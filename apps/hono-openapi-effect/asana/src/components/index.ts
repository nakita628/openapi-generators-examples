import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AgentCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['agent'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.Literal('asana_teammate').annotate({
      description: 'The subtype of the agent. `asana_teammate` is an Asana-built teammate.',
      jsonSchemaExamples: ['asana_teammate'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the agent.',
      jsonSchemaExamples: ['Developer Blog Writer'],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'AgentCompact' })

export type AgentCompact = Schema.Schema.Type<typeof AgentCompactSchema>

export const WorkspaceCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['workspace'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the workspace.',
      jsonSchemaExamples: ['My Company Workspace'],
    }),
  ),
})
  .annotate({
    description:
      'A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
  })
  .annotate({ identifier: 'WorkspaceCompact' })

export type WorkspaceCompact = Schema.Schema.Type<typeof WorkspaceCompactSchema>

export const AgentResponseSchema = (() => {
  const M0 = AgentCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A brief description of what the agent does.',
        readOnly: true,
      }),
    ),
    behavior_guidance: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "A description of the agent's behavior.",
        readOnly: true,
      }),
    ),
    workspace: (() => {
      const M0 = WorkspaceCompactSchema
      const M1 = Schema.Struct({})
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({
      description: 'The workspace this agent is instantiated within.',
      readOnly: true,
    }),
    photo: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          image_21x21: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image at 21x21 pixels.',
            }),
          ),
          image_27x27: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image at 27x27 pixels.',
            }),
          ),
          image_36x36: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image at 36x36 pixels.',
            }),
          ),
          image_60x60: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image at 60x60 pixels.',
            }),
          ),
          image_128x128: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image at 128x128 pixels.',
            }),
          ),
          image_1024x1024: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'JPEG image at 1024x1024 pixels.',
            }),
          ),
        }),
      ).annotate({
        description:
          "A map of the agent's avatar image in various sizes, or null if no photo is set.",
        jsonSchemaExamples: [
          {
            image_21x21: 'https://...',
            image_27x27: 'https://...',
            image_36x36: 'https://...',
            image_60x60: 'https://...',
            image_128x128: 'https://...',
            image_1024x1024: 'https://...',
          },
        ],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AgentResponse' })

export type AgentResponse = Schema.Schema.Type<typeof AgentResponseSchema>

export const AllocationBaseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['allocation'],
      readOnly: true,
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The localized day on which the allocation starts.',
      jsonSchemaExamples: ['2024-02-28'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The localized day on which the allocation ends.',
      jsonSchemaExamples: ['2024-02-28'],
    }),
  ),
  effort: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals(['hours', 'percent']).annotate({
            description:
              'The units used for tracking effort on an allocation, either "hours" or "percent".',
          }),
        ),
        value: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The numeric effort value on the allocation.',
            jsonSchemaExamples: [50],
          }),
        ),
      }),
    ).annotate({
      description:
        'The amount of time associated with the allocation, represented as a percentage or number of hours.',
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'AllocationBase' })

export type AllocationBase = Schema.Schema.Type<typeof AllocationBaseSchema>

export const UserCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['user'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "*Read-only except when same user as requester*. The user's name.",
      jsonSchemaExamples: ['Greg Sanchez'],
    }),
  ),
})
  .annotate({
    description:
      'A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
  })
  .annotate({ identifier: 'UserCompact' })

export type UserCompact = Schema.Schema.Type<typeof UserCompactSchema>

export const ProjectCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['project'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the project. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
      jsonSchemaExamples: ['Stuff to buy'],
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.Literals(['default_project', 'custom']).annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
      jsonSchemaExamples: ['default_project'],
    }),
  ),
})
  .annotate({
    description:
      'A *project* represents a prioritized list of tasks in Asana or a board with columns of tasks represented as cards. It exists in a single workspace or organization and is accessible to a subset of users in that workspace or organization, depending on its permissions.',
  })
  .annotate({ identifier: 'ProjectCompact' })

export type ProjectCompact = Schema.Schema.Type<typeof ProjectCompactSchema>

export const AllocationResponseSchema = (() => {
  const M0 = AllocationBaseSchema
  const M1 = Schema.Struct({
    assignee: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of allocation resource.',
              jsonSchemaExamples: ['Greg Sanchez'],
            }),
          ),
        }).annotate({ description: 'The user or placeholder assigned to the allocation.' })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    created_by: Schema.optionalKey(
      UserCompactSchema.annotate({ description: 'The user who created the allocation.' }),
    ),
    parent: Schema.optionalKey(
      ProjectCompactSchema.annotate({ description: 'The project the allocation is on.' }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The subtype of the allocation.',
        jsonSchemaExamples: ['project_allocation'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AllocationResponse' })

export type AllocationResponse = Schema.Schema.Type<typeof AllocationResponseSchema>

export const AllocationRequestSchema = (() => {
  const M0 = AllocationBaseSchema
  const M1 = Schema.Struct({
    assignee: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Globally unique identifier for the user or placeholder assigned to the allocation.',
      }),
    ),
    parent: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Globally unique identifier for the project the allocation is on.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AllocationRequest' })

export type AllocationRequest = Schema.Schema.Type<typeof AllocationRequestSchema>

export const EnumOptionSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['enum_option'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the enum option.',
      jsonSchemaExamples: ['Low'],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the enum option is a selectable value for the custom field.',
      jsonSchemaExamples: [true],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color of the enum option. Defaults to `none`.',
      jsonSchemaExamples: ['blue'],
    }),
  ),
})
  .annotate({
    description:
      'Enum options are the possible values which an enum custom field can adopt. An enum custom field must contain at least 1 enum option but no more than 500.\n\nYou can add enum options to a custom field by using the `POST /custom_fields/custom_field_gid/enum_options` endpoint.\n\n**It is not possible to remove or delete an enum option**. Instead, enum options can be disabled by updating the `enabled` field to false with the `PUT /enum_options/enum_option_gid` endpoint. Other attributes can be updated similarly.\n\nOn creation of an enum option, `enabled` is always set to `true`, meaning the enum option is a selectable value for the custom field. Setting `enabled=false` is equivalent to “trashing” the enum option in the Asana web app within the “Edit Fields” dialog. The enum option will no longer be selectable but, if the enum option value was previously set within a task, the task will retain the value.\n\nEnum options are an ordered list and by default new enum options are inserted at the end. Ordering in relation to existing enum options can be specified on creation by using `insert_before` or `insert_after` to reference an existing enum option. Only one of `insert_before` and `insert_after` can be provided when creating a new enum option.\n\nAn enum options list can be reordered with the `POST /custom_fields/custom_field_gid/enum_options/insert` endpoint.',
  })
  .annotate({ identifier: 'EnumOption' })

export type EnumOption = Schema.Schema.Type<typeof EnumOptionSchema>

export const CustomFieldCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['custom_field'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the custom field.',
      jsonSchemaExamples: ['Status'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'text',
      'enum',
      'multi_enum',
      'number',
      'date',
      'people',
      'reference',
    ]).annotate({
      description:
        '*Deprecated: new integrations should prefer the resource_subtype field.* The type of the custom field. Must be one of the given values.\n',
      readOnly: true,
    }),
  ),
  enum_options: Schema.optionalKey(
    Schema.Array(EnumOptionSchema).annotate({
      description:
        '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Conditional*. This field applies only to [custom field values](/docs/custom-fields-guide#/accessing-custom-field-values-on-tasks-or-projects) and is not available for [custom field definitions](/docs/custom-fields-guide#/accessing-custom-field-definitions).\nDetermines if the custom field is enabled or not. For more details, see the [Custom Fields documentation](/docs/custom-fields-guide#/enabled-and-disabled-values).',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  representation_type: Schema.optionalKey(
    Schema.Literals([
      'text',
      'enum',
      'multi_enum',
      'number',
      'date',
      'people',
      'formula',
      'custom_id',
      'reference',
    ]).annotate({
      description: 'This field tells the type of the custom field.',
      jsonSchemaExamples: ['number'],
      readOnly: true,
    }),
  ),
  id_prefix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'This field is the unique custom ID string for the custom field.',
      jsonSchemaExamples: ['ID'],
    }),
  ),
  input_restrictions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['task', 'project', 'portfolio', 'goal', 'team', 'record']).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
      }),
    ).annotate({ jsonSchemaExamples: [['task']] }),
  ),
  is_formula_field: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Conditional*. This flag describes whether a custom field is a formula custom field.',
      jsonSchemaExamples: [false],
    }),
  ),
  is_lookup_field: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
      jsonSchemaExamples: [false],
    }),
  ),
  date_value: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A string representing the date in YYYY-MM-DD format.',
            jsonSchemaExamples: ['2024-08-23'],
          }),
        ),
        date_time: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A string representing the date in ISO 8601 format. If no time value is selected, the value of `date-time` will be `null`.',
            jsonSchemaExamples: ['2024-08-23T22:00:00.000Z'],
          }),
        ),
      }),
    ).annotate({
      description:
        '*Conditional*. Only relevant for custom fields of type `date`. This object reflects the chosen date (and optionally, time) value of a `date` custom field. If no date is selected, the value of `date_value` will be `null`.',
    }),
  ),
  enum_value: Schema.optionalKey(
    (() => {
      const M0 = EnumOptionSchema
      const M1 = Schema.NullOr(Schema.Struct({})).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `enum`. This object is the chosen value of an `enum` custom field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  multi_enum_values: Schema.optionalKey(
    Schema.Array(EnumOptionSchema).annotate({
      description:
        '*Conditional*. Only relevant for custom fields of type `multi_enum`. This object is the chosen values of a `multi_enum` custom field.',
    }),
  ),
  number_value: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: '*Conditional*. This number is the value of a `number` custom field.',
      jsonSchemaExamples: [5.2],
    }),
  ),
  text_value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: '*Conditional*. This string is the value of a `text` custom field.',
      jsonSchemaExamples: ['Some Value'],
    }),
  ),
  display_value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "A string representation for the value of the custom field. Integrations that don't require the underlying type should use this field to read values. Using this field will future-proof an app against new custom field types.",
      jsonSchemaExamples: ['blue'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Custom Fields store the metadata that is used in order to add user-specified information to tasks in Asana. Be sure to reference the [custom fields](/reference/custom-fields) developer documentation for more information about how custom fields relate to various resources in Asana.\n\nUsers in Asana can [lock custom fields](https://asana.com/guide/help/premium/custom-fields#gl-lock-fields), which will make them read-only when accessed by other users. Attempting to edit a locked custom field will return HTTP error code `403 Forbidden`.',
  })
  .annotate({ identifier: 'CustomFieldCompact' })

export type CustomFieldCompact = Schema.Schema.Type<typeof CustomFieldCompactSchema>

export const CustomFieldBaseSchema = (() => {
  const M0 = CustomFieldCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: '[Opt In](/docs/inputoutput-options). The description of the custom field.',
        jsonSchemaExamples: ['Development team priority'],
      }),
    ),
    enum_options: Schema.optionalKey(
      Schema.Array(EnumOptionSchema).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `enum` or `multi_enum`. This array specifies the possible values which an `enum` custom field can adopt. To modify the enum options, refer to [working with enum options](/reference/createenumoptionforcustomfield).',
      }),
    ),
    precision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Only relevant for custom fields of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.\nThe identifier format will always have a precision of 0.',
        jsonSchemaExamples: [2],
      }),
    ),
    format: Schema.optionalKey(
      Schema.Literals([
        'currency',
        'identifier',
        'percentage',
        'custom',
        'duration',
        'none',
      ]).annotate({
        description: 'The format of this custom field.',
        jsonSchemaExamples: ['custom'],
      }),
    ),
    currency_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'ISO 4217 currency code to format this custom field. This will be null if the `format` is not `currency`.',
        jsonSchemaExamples: ['EUR'],
      }),
    ),
    custom_label: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'This is the string that appears next to the custom field value. This will be null if the `format` is not `custom`.',
        jsonSchemaExamples: ['gold pieces'],
      }),
    ),
    custom_label_position: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['prefix', 'suffix'])).annotate({
        description:
          'Only relevant for custom fields with `custom` format. This depicts where to place the custom label. This will be null if the `format` is not `custom`.',
        jsonSchemaExamples: ['suffix'],
      }),
    ),
    is_global_to_workspace: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This flag describes whether this custom field is available to every container in the workspace. Before project-specific custom fields, this field was always true.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    has_notifications_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Conditional*. This flag describes whether a follower of a task with this field should receive inbox notifications from changes to this field.',
        jsonSchemaExamples: [true],
      }),
    ),
    asana_created_field: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'a_v_requirements',
          'account_name',
          'actionable',
          'align_shipping_link',
          'align_status',
          'allotted_time',
          'appointment',
          'approval_stage',
          'approved',
          'article_series',
          'board_committee',
          'browser',
          'campaign_audience',
          'campaign_project_status',
          'campaign_regions',
          'channel_primary',
          'client_topic_type',
          'complete_by',
          'contact',
          'contact_email_address',
          'content_channels',
          'content_channels_needed',
          'content_stage',
          'content_type',
          'contract',
          'contract_status',
          'cost',
          'creation_stage',
          'creative_channel',
          'creative_needed',
          'creative_needs',
          'data_sensitivity',
          'deal_size',
          'delivery_appt',
          'delivery_appt_date',
          'department',
          'department_responsible',
          'design_request_needed',
          'design_request_type',
          'discussion_category',
          'do_this_task',
          'editorial_content_status',
          'editorial_content_tag',
          'editorial_content_type',
          'effort',
          'effort_level',
          'est_completion_date',
          'estimated_time',
          'estimated_value',
          'expected_cost',
          'external_steps_needed',
          'favorite_idea',
          'feedback_type',
          'financial',
          'funding_amount',
          'grant_application_process',
          'hiring_candidate_status',
          'idea_status',
          'ids_link',
          'ids_patient_link',
          'implementation_stage',
          'insurance',
          'interview_area',
          'interview_question_score',
          'itero_scan_link',
          'job_s_applied_to',
          'lab',
          'launch_status',
          'lead_status',
          'localization_language',
          'localization_market_team',
          'localization_status',
          'meeting_minutes',
          'meeting_needed',
          'minutes',
          'mrr',
          'must_localize',
          'name_of_foundation',
          'need_to_follow_up',
          'next_appointment',
          'next_steps_sales',
          'num_people',
          'number_of_user_reports',
          'office_location',
          'onboarding_activity',
          'owner',
          'participants_needed',
          'patient_date_of_birth',
          'patient_email',
          'patient_phone',
          'patient_status',
          'phone_number',
          'planning_category',
          'point_of_contact',
          'position',
          'post_format',
          'prescription',
          'priority',
          'priority_level',
          'product',
          'product_stage',
          'progress',
          'project_size',
          'project_status',
          'proposed_budget',
          'publish_status',
          'reason_for_scan',
          'referral',
          'request_type',
          'research_status',
          'responsible_department',
          'responsible_team',
          'risk_assessment_status',
          'room_name',
          'sales_counterpart',
          'sentiment',
          'shipping_link',
          'social_channels',
          'stage',
          'status',
          'status_design',
          'status_of_initiative',
          'system_setup',
          'task_progress',
          'team',
          'team_marketing',
          'team_responsible',
          'time_it_takes_to_complete_tasks',
          'timeframe',
          'treatment_type',
          'type_work_requests_it',
          'use_agency',
          'user_name',
          'vendor_category',
          'vendor_type',
          'word_count',
        ]),
      ).annotate({
        description:
          '*Conditional*. A unique identifier to associate this field with the template source of truth.',
        jsonSchemaExamples: ['priority'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomFieldBase' })

export type CustomFieldBase = Schema.Schema.Type<typeof CustomFieldBaseSchema>

export const CustomFieldRequestSchema = (() => {
  const M0 = CustomFieldBaseSchema
  const M1 = Schema.Struct({
    workspace: Schema.String.annotate({
      description: '*Create-Only* The workspace to create a custom field in.',
      jsonSchemaExamples: ['1331'],
    }),
    owned_by_app: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Allow-listed*. Instructs the API that this Custom Field is app-owned. This parameter is allow-listed to specific apps at this point in time. For apps that are not allow-listed, providing this parameter will result in a `403 Forbidden`.',
      }),
    ),
    people_value: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description:
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        }),
      ).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of user GIDs, emails, or the string "me", reflects the users to be written to a `people` custom field. Note that *write* operations will replace existing users (if any) in the custom field with the users specified in this array.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
    reference_value: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'The GID of an object.' })).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `reference`. This array of GIDs reflects the objects to be written to a `reference` custom field. Note that *write* operations will replace existing objects (if any) in the custom field with the objects specified in this array.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomFieldRequest' })

export type CustomFieldRequest = Schema.Schema.Type<typeof CustomFieldRequestSchema>

export const CustomFieldCreateRequestSchema = (() => {
  const M0 = CustomFieldRequestSchema
  const M1 = Schema.Struct({
    resource_subtype: Schema.Literals([
      'text',
      'enum',
      'multi_enum',
      'number',
      'date',
      'people',
      'reference',
    ]).annotate({
      description: 'The type of the custom field. Must be one of the given values.',
      jsonSchemaExamples: ['text'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomFieldCreateRequest' })

export type CustomFieldCreateRequest = Schema.Schema.Type<typeof CustomFieldCreateRequestSchema>

export const AddCustomFieldSettingRequestSchema = Schema.Struct({
  custom_field: Schema.Union([
    Schema.String.annotate({
      description: 'The custom field to associate with this container.',
      jsonSchemaExamples: ['14916'],
    }),
    CustomFieldCreateRequestSchema,
  ]),
  is_important: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this field should be considered important to this container (for instance, to display in the list view of items in the container).',
      jsonSchemaExamples: [true],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A gid of a Custom Field Setting on this container, before which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A gid of a Custom Field Setting on this container, after which the new Custom Field Setting will be added.  `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
}).annotate({ identifier: 'AddCustomFieldSettingRequest' })

export type AddCustomFieldSettingRequest = Schema.Schema.Type<
  typeof AddCustomFieldSettingRequestSchema
>

export const AddFollowersRequestSchema = Schema.Struct({
  followers: Schema.String.annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: ['521621,621373'],
  }),
}).annotate({ identifier: 'AddFollowersRequest' })

export type AddFollowersRequest = Schema.Schema.Type<typeof AddFollowersRequestSchema>

export const AddMembersRequestSchema = Schema.Struct({
  members: Schema.String.annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: ['521621,621373'],
  }),
}).annotate({ identifier: 'AddMembersRequest' })

export type AddMembersRequest = Schema.Schema.Type<typeof AddMembersRequestSchema>

export const AsanaNamedResourceSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the object.',
      jsonSchemaExamples: ['Bug Task'],
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'AsanaNamedResource' })

export type AsanaNamedResource = Schema.Schema.Type<typeof AsanaNamedResourceSchema>

export const AsanaResourceSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'AsanaResource' })

export type AsanaResource = Schema.Schema.Type<typeof AsanaResourceSchema>

export const AttachmentCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['attachment'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the file.',
      jsonSchemaExamples: ['Screenshot.png'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
      jsonSchemaExamples: ['dropbox'],
    }),
  ),
})
  .annotate({
    description:
      "An *attachment* object represents any file attached to a task in Asana, whether it's an uploaded file or one associated via a third-party service such as Dropbox or Google Drive.",
  })
  .annotate({ identifier: 'AttachmentCompact' })

export type AttachmentCompact = Schema.Schema.Type<typeof AttachmentCompactSchema>

export const AttachmentBaseSchema = AttachmentCompactSchema

export type AttachmentBase = Schema.Schema.Type<typeof AttachmentBaseSchema>

export const AttachmentRequestSchema = Schema.Struct({
  resource_subtype: Schema.optionalKey(
    Schema.Literals(['asana', 'external']).annotate({
      description:
        'The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.\n',
      jsonSchemaExamples: ['external'],
    }),
  ),
  file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Required for `asana` attachments.\n' }),
  ),
  parent: Schema.String.annotate({
    description:
      'Required identifier of the parent task, project, or project_brief, as a string.\n',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the external resource being attached. Required for attachments of type `external`.\n',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the external resource being attached. Required for attachments of type `external`.\n',
    }),
  ),
  connect_to_app: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. Only relevant for external attachments with a parent task.\nA boolean indicating whether the current app should be connected with\nthe attachment for the purposes of showing an app components widget.\nRequires the app to have been added to a project the parent task is in.\nThis property can only be set if an OAuth token is used to authenticate the request.\n\nCriteria for displaying app widget:\n1. An OAuth token must be used to authenticate the request\n2. The app needs to have its `widget_metadata_url` configured in the developer console\n3. The task the attachment is being attached to must be in a project with the app installed',
    }),
  ),
}).annotate({ identifier: 'AttachmentRequest' })

export type AttachmentRequest = Schema.Schema.Type<typeof AttachmentRequestSchema>

export const TaskCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the task.',
      jsonSchemaExamples: ['Bug Task'],
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.Literals(['default_task', 'milestone', 'approval', 'custom']).annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe resource_subtype `milestone` represent a single moment in time. This means tasks with this subtype cannot have a start_date.',
      jsonSchemaExamples: ['default_task'],
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.Struct({
      gid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Globally unique identifier of the resource.',
          jsonSchemaExamples: ['1111'],
        }),
      ),
      resource_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The type of resource.',
          jsonSchemaExamples: ['user'],
        }),
      ),
    }).annotate({
      description:
        '[Opt In](/docs/inputoutput-options). A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'The *task* is the basic object around which many operations in Asana are centered.',
  })
  .annotate({ identifier: 'TaskCompact' })

export type TaskCompact = Schema.Schema.Type<typeof TaskCompactSchema>

export const AttachmentResponseSchema = (() => {
  const M0 = AttachmentCompactSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    download_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'The URL containing the content of the attachment.\n*Note:* May be null if the attachment is hosted by [Box](https://www.box.com/) and will be null if the attachment is a Video Message hosted by [Vimeo](https://vimeo.com/). If present, this URL may only be valid for two minutes from the time of retrieval. You should avoid persisting this URL somewhere and just refresh it on demand to ensure you do not keep stale URLs.',
        jsonSchemaExamples: ['https://s3.amazonaws.com/assets/1234/Screenshot.png'],
        readOnly: true,
      }),
    ),
    permanent_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'A stable URL for accessing the attachment through the Asana web application. This URL redirects to the file download location (e.g., an S3 link) if the user is authenticated and authorized to view the parent object (e.g., a task). Unauthorized users will receive a `403 Forbidden` response. This link is persistent and does not expire, but requires an active session to resolve.',
        jsonSchemaExamples: ['https://app.asana.com/app/asana/-/get_asset?asset_id=1234567890'],
        readOnly: true,
      }),
    ),
    host: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The service hosting the attachment. Valid values are `asana`, `dropbox`, `gdrive`, `onedrive`, `box`, `vimeo`, and `external`.',
        jsonSchemaExamples: ['dropbox'],
        readOnly: true,
      }),
    ),
    parent: Schema.optionalKey(
      (() => {
        const M0 = TaskCompactSchema
        const M1 = Schema.NullOr(
          Schema.Struct({
            resource_subtype: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The resource subtype of the parent resource that the filter applies to.',
                jsonSchemaExamples: ['default_task'],
              }),
            ),
          }),
        ).annotate({ description: 'The task this attachment is attached to.', readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The size of the attachment in bytes. Only present when the `resource_subtype` is `asana`.',
        jsonSchemaExamples: [12345],
        readOnly: true,
      }),
    ),
    view_url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'The URL where the attachment can be viewed, which may be friendlier to users in a browser than just directing them to a raw file. May be null if no view URL exists for the service.',
        jsonSchemaExamples: ['https://www.dropbox.com/s/123/Screenshot.png'],
        readOnly: true,
      }),
    ),
    connected_to_app: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the attachment is connected to the app making the request for the purposes of showing an app components widget. Only present when the `resource_subtype` is `external` or `gdrive`.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AttachmentResponse' })

export type AttachmentResponse = Schema.Schema.Type<typeof AttachmentResponseSchema>

export const AuditLogEventActorSchema = Schema.Struct({
  actor_type: Schema.optionalKey(
    Schema.Literals([
      'user',
      'asana',
      'asana_support',
      'anonymous',
      'external_administrator',
      'data_retention_policy',
    ]).annotate({
      description:
        'The type of actor.\nCan be one of `user`, `asana`, `asana_support`, `anonymous`, `external_administrator`, or `data_retention_policy`.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the actor, if it is a user.',
      jsonSchemaExamples: ['1111'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the actor, if it is a user.',
      jsonSchemaExamples: ['Greg Sanchez'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the actor, if it is a user.',
      jsonSchemaExamples: ['gregsanchez@example.com'],
    }),
  ),
})
  .annotate({ description: 'The entity that triggered the event. Will typically be a user.' })
  .annotate({ identifier: 'AuditLogEventActor' })

export type AuditLogEventActor = Schema.Schema.Type<typeof AuditLogEventActorSchema>

export const AuditLogEventResourceSchema = Schema.Struct({
  resource_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of resource.', jsonSchemaExamples: ['task'] }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subtype of resource. Most resources will not have a subtype.',
      jsonSchemaExamples: ['milestone'],
    }),
  ),
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource.',
      jsonSchemaExamples: ['1111'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the resource.',
      jsonSchemaExamples: ['Example Task'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email of the resource, if applicable.' }),
  ),
})
  .annotate({ description: 'The primary object that was affected by this event.' })
  .annotate({ identifier: 'AuditLogEventResource' })

export type AuditLogEventResource = Schema.Schema.Type<typeof AuditLogEventResourceSchema>

export const AuditLogEventDetailsSchema = Schema.Struct({
  old_value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The previous value of the field that was modified in the audited event.',
    }),
  ),
  new_value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The new value after the modification in the audited event.',
    }),
  ),
  group: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The division or organizational unit where the event occurred. Primarily used to scope role change events (e.g., `user_division_admin_role_changed`), but may appear in other contexts involving group-level changes.',
    }),
  ),
  saml_response: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The response received from the IdP when a user logs in with SAML SSO. Present on `user_login_failed` and `user_login_succeeded` events.',
    }),
  ),
})
  .annotate({
    description: 'Event specific details. The schema will vary depending on the `event_type`.',
  })
  .annotate({ identifier: 'AuditLogEventDetails' })

export type AuditLogEventDetails = Schema.Schema.Type<typeof AuditLogEventDetailsSchema>

export const AuditLogEventContextSchema = Schema.Struct({
  context_type: Schema.optionalKey(
    Schema.Literals([
      'web',
      'desktop',
      'mobile',
      'asana_support',
      'asana',
      'email',
      'api',
    ]).annotate({
      description:
        'The type of context.\nCan be one of `web`, `desktop`, `mobile`, `asana_support`, `asana`, `email`, or `api`.',
      jsonSchemaExamples: ['web'],
    }),
  ),
  api_authentication_method: Schema.optionalKey(
    Schema.Literals(['cookie', 'oauth', 'personal_access_token', 'service_account']).annotate({
      description:
        'The authentication method used in the context of an API request.\nOnly present if the `context_type` is `api`. Can be one of `cookie`, `oauth`, `personal_access_token`, or `service_account`.',
    }),
  ),
  client_ip_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IP address of the client that initiated the event, if applicable.',
      jsonSchemaExamples: ['1.1.1.1'],
    }),
  ),
  user_agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user agent of the client that initiated the event, if applicable.',
      jsonSchemaExamples: [
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
      ],
    }),
  ),
  oauth_app_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the OAuth App that initiated the event.\nOnly present if the `api_authentication_method` is `oauth`.',
    }),
  ),
  rule_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the automation rule that initiated the event.',
      jsonSchemaExamples: ['When Task is added to this project'],
    }),
  ),
  on_behalf_of_user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user who requested a change via support.',
      jsonSchemaExamples: [12345],
    }),
  ),
})
  .annotate({ description: 'The context from which this event originated.' })
  .annotate({ identifier: 'AuditLogEventContext' })

export type AuditLogEventContext = Schema.Schema.Type<typeof AuditLogEventContextSchema>

export const AuditLogEventSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the `AuditLogEvent`, as a string.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the event was created.',
      jsonSchemaExamples: ['2021-01-01T00:00:00.000Z'],
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the event.',
      jsonSchemaExamples: ['task_deleted'],
    }),
  ),
  event_category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category that this `event_type` belongs to.',
      jsonSchemaExamples: ['deletion'],
    }),
  ),
  actor: Schema.optionalKey(AuditLogEventActorSchema),
  resource: Schema.optionalKey(AuditLogEventResourceSchema),
  details: Schema.optionalKey(AuditLogEventDetailsSchema),
  context: Schema.optionalKey(AuditLogEventContextSchema),
})
  .annotate({
    description:
      'An object representing a single event within an Asana domain.\n\nEvery audit log event is comprised of an `event_type`, `actor`, `resource`, and `context`. Some events will include additional metadata about the event under `details`. See our [currently supported list of events](/docs/audit-log-events#supported-audit-log-events) for more details.',
  })
  .annotate({ identifier: 'AuditLogEvent' })

export type AuditLogEvent = Schema.Schema.Type<typeof AuditLogEventSchema>

export const BatchRequestActionSchema = Schema.Struct({
  relative_path: Schema.String.annotate({
    description:
      'The path of the desired endpoint relative to the API’s base URL. Query parameters are not accepted here; put them in `data` instead.',
    jsonSchemaExamples: ['/tasks/123'],
  }),
  method: Schema.Literals(['get', 'post', 'put', 'delete', 'patch', 'head']).annotate({
    description: 'The HTTP method you wish to emulate for the action.',
    jsonSchemaExamples: ['get'],
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'For `GET` requests, this should be a map of query parameters you would have normally passed in the URL. Options and pagination are not accepted here; put them in `options` instead. For `POST`, `PATCH`, and `PUT` methods, this should be the content you would have normally put in the data field of the body.',
      jsonSchemaExamples: [{ assignee: 'me', workspace: '1337' }],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Pagination limit for the request.',
          jsonSchemaExamples: [50],
        }),
      ),
      offset: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Pagination offset for the request.',
          jsonSchemaExamples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The fields to retrieve in the request.',
          jsonSchemaExamples: [['name', 'gid', 'notes', 'completed']],
        }),
      ),
    }).annotate({
      description:
        'Pagination (`limit` and `offset`) and output options (`fields` or `expand`) for the action. “Pretty” JSON output is not an available option on individual actions; if you want pretty output, specify that option on the parent request.',
      jsonSchemaExamples: [{ limit: 3, fields: ['name', 'notes', 'completed'] }],
    }),
  ),
})
  .annotate({ description: 'An action object for use in a batch request.' })
  .annotate({ identifier: 'BatchRequestAction' })

export type BatchRequestAction = Schema.Schema.Type<typeof BatchRequestActionSchema>

export const BatchRequestSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(BatchRequestActionSchema)),
})
  .annotate({ description: 'A request object for use in a batch request.' })
  .annotate({ identifier: 'BatchRequest' })

export type BatchRequest = Schema.Schema.Type<typeof BatchRequestSchema>

export const BatchResponseSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code that the invoked endpoint returned.',
      jsonSchemaExamples: [200],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A map of HTTP headers specific to this result. This is primarily used for returning a `Location` header to accompany a `201 Created` result.  The parent HTTP response will contain all common headers.',
      jsonSchemaExamples: [{ location: '/tasks/1234' }],
    }),
  ),
  body: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The JSON body that the invoked endpoint returned.',
      jsonSchemaExamples: [
        {
          data: {
            gid: '1967',
            completed: false,
            name: 'Hello, world!',
            notes: 'How are you today?',
          },
        },
      ],
    }),
  ),
})
  .annotate({ description: 'A response object returned from a batch request.' })
  .annotate({ identifier: 'BatchResponse' })

export type BatchResponse = Schema.Schema.Type<typeof BatchResponseSchema>

export const BudgetCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['budget'],
      readOnly: true,
    }),
  ),
  budget_type: Schema.optionalKey(
    Schema.Literals(['cost', 'time']).annotate({
      description:
        'The type of the budget, in "cost" or "time". The value of this property will dictate how the corresponding values for actual, estimate, and total are interpreted.',
    }),
  ),
})
  .annotate({ description: 'A *budget* object represents a budget for a given parent.' })
  .annotate({ identifier: 'BudgetCompact' })

export type BudgetCompact = Schema.Schema.Type<typeof BudgetCompactSchema>

export const BudgetEstimateRequestSchema = Schema.Struct({
  billable_status_filter: Schema.optionalKey(
    Schema.Literals(['billable', 'non_billable', 'any']).annotate({
      description:
        'Billable status filter applied to the estimate when `source` is `tasks`. Ignored when `source` is `capacity_plans` or `none`. When not provided, defaults to `billable`.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['none', 'tasks', 'capacity_plans']).annotate({
      description:
        'The data source for the estimate. `tasks`: use task-level estimated time attributed to the parent. `capacity_plans`: use capacity plan estimates attributed to the parent. `none`: disables the estimate; only valid when `enabled` is `false`. When `enabled` is `true`, `source` must not be `none`.',
      jsonSchemaExamples: ['tasks'],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Controls whether the estimate is displayed in the budget. This flag primarily affects UI presentation and the response payload. When `false` (and `source` is `none`), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({
    description:
      'Defines how the estimate portion of a budget is configured. This object controls whether the estimate is enabled, what data source it uses, and which tasks (by billable status) are included in calculating the estimate value. When disabled (enabled: false and source: none), the estimate is hidden and the API response will return `value: null` and `units: null` for this field.',
  })
  .annotate({ identifier: 'BudgetEstimateRequest' })

export type BudgetEstimateRequest = Schema.Schema.Type<typeof BudgetEstimateRequestSchema>

export const BudgetEstimateResponseSchema = (() => {
  const M0 = BudgetEstimateRequestSchema
  const M1 = Schema.Struct({
    units: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The units of the estimate value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `source` is `none` and `enabled` is `false`, this field will be `null`.',
        jsonSchemaExamples: ['USD'],
        readOnly: true,
      }),
    ),
    value: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The aggregated estimate value for the budget. This value is computed based on the selected `source` and, when `source` is `tasks`, the specified `billable_status_filter`. When `budget_type` is `time`, represents the aggregated estimated minutes on the parent. When `budget_type` is `cost`, represents the aggregated estimated cost on the parent (estimated time x resource rate). When `source` is `none` and `enabled` is `false`, this field will be `null`.',
        jsonSchemaExamples: [100],
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'Represents the computed estimate portion of a budget. This object includes the calculated estimate value and its corresponding units. The estimate reflects aggregated data from the configured source, and when source is tasks, the specified billable_status_filter determines which tasks contribute. When disabled (enabled: false and source: none), both value and units will be null.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BudgetEstimateResponse' })

export type BudgetEstimateResponse = Schema.Schema.Type<typeof BudgetEstimateResponseSchema>

export const BudgetActualRequestSchema = Schema.Struct({
  billable_status_filter: Schema.optionalKey(
    Schema.Literals(['billable', 'non_billable', 'any']).annotate({
      description:
        'Billable status filter applied to time tracking entries contributing to the actual value. Determines which entries are included in aggregation. When not provided, defaults to `billable`.',
      jsonSchemaExamples: ['billable'],
    }),
  ),
})
  .annotate({
    description:
      'Defines the configuration of the actual portion of a budget. The actual value represents aggregated time tracking data attributed to the budget’s parent. This object controls which time entries are included based on their billable status. When no entries match the selected filter, the value will be 0.',
  })
  .annotate({ identifier: 'BudgetActualRequest' })

export type BudgetActualRequest = Schema.Schema.Type<typeof BudgetActualRequestSchema>

export const BudgetActualResponseSchema = (() => {
  const M0 = BudgetActualRequestSchema
  const M1 = Schema.Struct({
    value: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The aggregated actual value for the budget. * When `budget_type` is `time`, represents the total actual minutes from time tracking entries. * When `budget_type` is `cost`, represents the total actual cost, computed as (actual time × resource rate).',
        jsonSchemaExamples: [100],
        readOnly: true,
      }),
    ),
    units: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The units of the actual value. * When `budget_type` is `time`, units are `"minutes"`. * When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level.',
        jsonSchemaExamples: ['USD'],
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'Represents the computed actual portion of a budget. The actual value is derived from time tracking entries attributed to the budget’s parent, filtered according to the specified billable_status_filter. When budget_type is time, it represents minutes; when budget_type is cost, it represents total cost (actual time × resource rate). When no applicable entries exist, value will be 0.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BudgetActualResponse' })

export type BudgetActualResponse = Schema.Schema.Type<typeof BudgetActualResponseSchema>

export const BudgetTotalRequestSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the total value is active and should be displayed in the budget. This flag primarily affects UI presentation and the response payload.',
      jsonSchemaExamples: [true],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The user-set value for the total budget. When `budget_type` is `time`, represents minutes. When `budget_type` is `cost`, represents the monetary amount in the domain's currency. This value is stored separately for each `budget_type`, so switching between types preserves each value.",
      jsonSchemaExamples: [100],
    }),
  ),
})
  .annotate({
    description:
      'Defines how the total portion of a budget is configured. The total represents a user-defined target value, not an aggregated one. This object specifies whether the total is displayed and the current value for the selected budget_type.',
  })
  .annotate({ identifier: 'BudgetTotalRequest' })

export type BudgetTotalRequest = Schema.Schema.Type<typeof BudgetTotalRequestSchema>

export const BudgetTotalResponseSchema = (() => {
  const M0 = BudgetTotalRequestSchema
  const M1 = Schema.Struct({
    units: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The units of the total value. When `budget_type` is `time`, units are `"minutes"`. When `budget_type` is `cost`, units are the ISO 4217 currency code configured at the domain level. When `enabled` is `false`, this field will be `null`.',
        jsonSchemaExamples: ['USD'],
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'Represents the configured total portion of a budget. The total value is user-defined and may differ for each budget_type. When budget_type is time, it is expressed in minutes; when budget_type is cost, it is expressed in the domain’s ISO 4217 currency code. When enabled is false, both value and units will be null.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BudgetTotalResponse' })

export type BudgetTotalResponse = Schema.Schema.Type<typeof BudgetTotalResponseSchema>

export const BudgetResponseSchema = (() => {
  const M0 = BudgetCompactSchema
  const M1 = Schema.Struct({
    estimate: Schema.optionalKey(BudgetEstimateResponseSchema),
    actual: Schema.optionalKey(BudgetActualResponseSchema),
    total: Schema.optionalKey(BudgetTotalResponseSchema),
    parent: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({})
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BudgetResponse' })

export type BudgetResponse = Schema.Schema.Type<typeof BudgetResponseSchema>

export const BudgetRequestSchema = (() => {
  const M0 = BudgetCompactSchema
  const M1 = Schema.Struct({
    estimate: Schema.optionalKey(BudgetEstimateRequestSchema),
    actual: Schema.optionalKey(BudgetActualRequestSchema),
    total: Schema.optionalKey(BudgetTotalRequestSchema),
    parent: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Globally unique ID of the parent object: project. Can only be set on create, immutable thereafter.',
        jsonSchemaExamples: ['181636'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BudgetRequest' })

export type BudgetRequest = Schema.Schema.Type<typeof BudgetRequestSchema>

export const CustomFieldResponseSchema = (() => {
  const M0 = CustomFieldBaseSchema
  const M1 = Schema.Struct({
    representation_type: Schema.optionalKey(
      Schema.Literals([
        'text',
        'enum',
        'multi_enum',
        'number',
        'date',
        'people',
        'formula',
        'custom_id',
        'reference',
      ]).annotate({
        description: 'This field tells the type of the custom field.',
        jsonSchemaExamples: ['number'],
        readOnly: true,
      }),
    ),
    id_prefix: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'This field is the unique custom ID string for the custom field.',
        jsonSchemaExamples: ['ID'],
      }),
    ),
    input_restrictions: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['task', 'project', 'portfolio', 'goal', 'team', 'record']).annotate({
          description:
            '*Conditional*. Only relevant for custom fields of type `reference`. This array of strings reflects the allowed types of objects that can be written to a `reference` custom field value.',
        }),
      ).annotate({ jsonSchemaExamples: [['task']] }),
    ),
    is_formula_field: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Conditional*. This flag describes whether a custom field is a formula custom field.',
        jsonSchemaExamples: [false],
      }),
    ),
    is_lookup_field: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Conditional*. This flag describes whether a custom field is a lookup custom field.',
        jsonSchemaExamples: [false],
      }),
    ),
    is_value_read_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '*Conditional*. This flag describes whether a custom field is read only.',
        jsonSchemaExamples: [false],
      }),
    ),
    created_by: Schema.optionalKey(Schema.NullOr(UserCompactSchema)),
    people_value: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `people`. This array of [compact user](/reference/users) objects reflects the values of a `people` custom field.',
      }),
    ),
    reference_value: Schema.optionalKey(
      Schema.Array(AsanaNamedResourceSchema).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `reference`. This array of objects reflects the values of a `reference` custom field.',
      }),
    ),
    html_text_value: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          '*Conditional*. Only relevant for custom fields of type `text`. This is the HTML representation of the text value of a custom field, corresponding to the `text_value` plain-text field. See [rich text](/docs/rich-text#reading-rich-text).',
        jsonSchemaExamples: ['<body>Some Value</body>'],
        readOnly: true,
      }),
    ),
    privacy_setting: Schema.optionalKey(
      Schema.Literals(['public_with_guests', 'public', 'private']).annotate({
        description:
          'The privacy setting of the custom field. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
        jsonSchemaExamples: ['public_with_guests'],
      }),
    ),
    default_access_level: Schema.optionalKey(
      Schema.Literals(['admin', 'editor', 'user']).annotate({
        description:
          "The default access level when inviting new members to the custom field. This isn't applied when the `privacy_setting` is `private`, or the user is a guest. For local fields in a project or portfolio, the user must additionally have permission to modify the container itself.",
        jsonSchemaExamples: ['user'],
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.Literals([
        'text',
        'enum',
        'multi_enum',
        'number',
        'date',
        'people',
        'reference',
      ]).annotate({
        description: 'The type of the custom field. Must be one of the given values.\n',
        jsonSchemaExamples: ['text'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomFieldResponse' })

export type CustomFieldResponse = Schema.Schema.Type<typeof CustomFieldResponseSchema>

export const CustomFieldSettingCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['custom_field_setting'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Custom Fields Settings objects represent the many-to-many join of the Custom Field and Project as well as stores information that is relevant to that particular pairing.',
  })
  .annotate({ identifier: 'CustomFieldSettingCompact' })

export type CustomFieldSettingCompact = Schema.Schema.Type<typeof CustomFieldSettingCompactSchema>

export const CustomFieldSettingBaseSchema = CustomFieldSettingCompactSchema

export type CustomFieldSettingBase = Schema.Schema.Type<typeof CustomFieldSettingBaseSchema>

export const CustomFieldSettingResponseSchema = (() => {
  const M0 = CustomFieldSettingCompactSchema
  const M1 = Schema.Struct({
    project: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Deprecated: new integrations should prefer the `parent` field.* The id of the project that this custom field settings refers to.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    is_important: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a project or portfolio.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    parent: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            'The parent to which the custom field is applied. This can be a project or portfolio and indicates that the tasks or projects that the parent contains may be given custom field values for this custom field.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    custom_field: Schema.optionalKey(
      (() => {
        const M0 = CustomFieldResponseSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The custom field that is applied to the `parent`.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomFieldSettingResponse' })

export type CustomFieldSettingResponse = Schema.Schema.Type<typeof CustomFieldSettingResponseSchema>

export const CustomTypeCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['custom_type'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the custom type.',
      jsonSchemaExamples: ['Bug ticket'],
    }),
  ),
  asana_created_type_identifier: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'COMMAND_TICKET',
        'COMMAND_RELEASE',
        'COMMAND_TEAMSPACE',
        'SERVICE_TICKET',
        'SERVICE_CONVERSATION',
        'SERVICE_QUEUE',
      ]),
    ).annotate({
      description:
        '*Read-only*. A stable identifier present when this custom type was created by Asana as part of an Asana product (for example, a Command ticket type or a Service queue type). `null` for custom types created by users, and for Asana-created types that do not have a public identifier yet. New values may be added over time as Asana products introduce new types; integrations should tolerate unrecognized values.',
      jsonSchemaExamples: ['COMMAND_TICKET'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nCustom Types extend the types of Asana Objects.',
  })
  .annotate({ identifier: 'CustomTypeCompact' })

export type CustomTypeCompact = Schema.Schema.Type<typeof CustomTypeCompactSchema>

export const CustomTypeBaseSchema = CustomTypeCompactSchema

export type CustomTypeBase = Schema.Schema.Type<typeof CustomTypeBaseSchema>

export const CustomTypeStatusOptionCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['custom_type_status_option'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the custom type status option.',
      jsonSchemaExamples: ['Solution pending'],
    }),
  ),
})
  .annotate({
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>custom_types:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
  })
  .annotate({ identifier: 'CustomTypeStatusOptionCompact' })

export type CustomTypeStatusOptionCompact = Schema.Schema.Type<
  typeof CustomTypeStatusOptionCompactSchema
>

export const CustomTypeStatusOptionResponseSchema = (() => {
  const M0 = CustomTypeStatusOptionCompactSchema
  const M1 = Schema.Struct({
    completion_state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The completion state the custom type status option corresponds to, all custom types must have one ‘Incomplete’ and ‘Complete’ status option.',
        jsonSchemaExamples: ['Incomplete'],
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Whether or not the custom type status option is a selectable value for the custom type.',
        jsonSchemaExamples: [true],
      }),
    ),
    color: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The color associated with the custom type status option. Defaults to ‘none’.',
        jsonSchemaExamples: ['blue'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomTypeStatusOptionResponse' })

export type CustomTypeStatusOptionResponse = Schema.Schema.Type<
  typeof CustomTypeStatusOptionResponseSchema
>

export const CustomTypeResponseSchema = (() => {
  const M0 = CustomTypeCompactSchema
  const M1 = Schema.Struct({
    status_options: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CustomTypeStatusOptionResponseSchema)).annotate({
        description: 'The available options for the custom type.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomTypeResponse' })

export type CustomTypeResponse = Schema.Schema.Type<typeof CustomTypeResponseSchema>

export const CustomTypeStatusOptionBaseSchema = CustomTypeStatusOptionCompactSchema

export type CustomTypeStatusOptionBase = Schema.Schema.Type<typeof CustomTypeStatusOptionBaseSchema>

export const DependencyTypeRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DependencyTypeRequest',
})

export type DependencyTypeRequest = Schema.Schema.Type<typeof DependencyTypeRequestSchema>

export const SectionCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['section'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the section (i.e. the text displayed as the section header).',
      jsonSchemaExamples: ['Next Actions'],
    }),
  ),
})
  .annotate({
    description:
      'A *section* is a subdivision of a project that groups tasks together. It can either be a header above a list of tasks in a list view or a column in a board view of a project.',
  })
  .annotate({ identifier: 'SectionCompact' })

export type SectionCompact = Schema.Schema.Type<typeof SectionCompactSchema>

export const TaskMembershipSchema = Schema.Struct({
  project: Schema.optionalKey(ProjectCompactSchema),
  section: Schema.optionalKey(Schema.NullOr(SectionCompactSchema)),
}).annotate({ identifier: 'TaskMembership' })

export type TaskMembership = Schema.Schema.Type<typeof TaskMembershipSchema>

export const EffectiveTaskMembershipSchema = (() => {
  const M0 = TaskMembershipSchema
  const M1 = Schema.Struct({
    is_inherited: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether this membership is inherited from an ancestor task (`true`) or is a direct membership (`false`).',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      "A task's project membership, indicating whether the membership is direct or inherited from an ancestor task.",
  })
  .annotate({ identifier: 'EffectiveTaskMembership' })

export type EffectiveTaskMembership = Schema.Schema.Type<typeof EffectiveTaskMembershipSchema>

export const EmptyResponseSchema = Schema.Struct({})
  .annotate({
    description:
      'An empty object. Some endpoints do not return an object on success. The success is conveyed through a 2-- status code and returning an empty object.',
  })
  .annotate({ identifier: 'EmptyResponse' })

export type EmptyResponse = Schema.Schema.Type<typeof EmptyResponseSchema>

export const EnumOptionBaseSchema = EnumOptionSchema

export type EnumOptionBase = Schema.Schema.Type<typeof EnumOptionBaseSchema>

export const EnumOptionInsertRequestSchema = Schema.Struct({
  enum_option: Schema.String.annotate({
    description: 'The gid of the enum option to relocate.',
    jsonSchemaExamples: ['97285'],
  }),
  before_enum_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  after_enum_option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
}).annotate({ identifier: 'EnumOptionInsertRequest' })

export type EnumOptionInsertRequest = Schema.Schema.Type<typeof EnumOptionInsertRequestSchema>

export const EnumOptionRequestSchema = (() => {
  const M0 = EnumOptionSchema
  const M1 = Schema.Struct({
    insert_before: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An existing enum option within this custom field before which the new enum option should be inserted. Cannot be provided together with after_enum_option.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    insert_after: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An existing enum option within this custom field after which the new enum option should be inserted. Cannot be provided together with before_enum_option.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'EnumOptionRequest' })

export type EnumOptionRequest = Schema.Schema.Type<typeof EnumOptionRequestSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message providing more detail about the error that occurred, if available.',
      jsonSchemaExamples: ['project: Missing input'],
      readOnly: true,
    }),
  ),
  help: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information directing developers to resources on how to address and fix the problem, if available.',
      jsonSchemaExamples: [
        "For more information on API status codes and how to handle them, read the docs on errors: https://asana.github.io/developer-docs/#errors'",
      ],
      readOnly: true,
    }),
  ),
  phrase: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*500 errors only*. A unique error phrase which can be used when contacting developer support to help identify the exact occurrence of the problem in Asana's logs.",
      jsonSchemaExamples: ['6 sad squid snuggle softly'],
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
})
  .annotate({
    description:
      'Sadly, sometimes requests to the API are not successful. Failures can\noccur for a wide range of reasons. In all cases, the API should return\nan HTTP Status Code that indicates the nature of the failure,\nwith a response body in JSON format containing additional information.\n\n\nIn the event of a server error the response body will contain an error\nphrase. These phrases are automatically generated using the\n[node-asana-phrase\nlibrary](https://github.com/Asana/node-asana-phrase) and can be used by\nAsana support to quickly look up the incident that caused the server\nerror.',
  })
  .annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const EventResponseSchema = Schema.Struct({
  user: Schema.optionalKey(
    (() => {
      const M0 = UserCompactSchema
      const M1 = Schema.Unknown.annotate({ description: 'The user who triggered the event.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  resource: Schema.optionalKey(
    (() => {
      const M0 = AsanaNamedResourceSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The resource which has triggered the event by being modified in some way.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Deprecated: Refer to the resource_type of the resource.* The type of the resource that generated the event.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of action taken on the **resource** that triggered the event.  This can be one of `changed`, `added`, `removed`, `deleted`, or `undeleted` depending on the nature of the event.',
      jsonSchemaExamples: ['changed'],
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    (() => {
      const M0 = AsanaNamedResourceSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'For added/removed events, the parent object that resource was added to or removed from. The parent will be `null` for other event types.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the event occurred.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  change: Schema.optionalKey(
    Schema.Struct({
      field: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the field that has changed in the resource.',
          jsonSchemaExamples: ['assignee'],
          readOnly: true,
        }),
      ),
      action: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The type of action taken on the **field** which has been changed.  This can be one of `changed`, `added`, or `removed` depending on the nature of the change.',
          jsonSchemaExamples: ['changed'],
          readOnly: true,
        }),
      ),
      new_value: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            "*Conditional.* This property is only present when the value of the event's `change.action` is `changed` _and_ the `new_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
          jsonSchemaExamples: [{ gid: '12345', resource_type: 'user' }],
        }),
      ),
      added_value: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            "*Conditional.* This property is only present when the value of the event's `change.action` is `added` _and_ the `added_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
          jsonSchemaExamples: [{ gid: '12345', resource_type: 'user' }],
        }),
      ),
      removed_value: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            "*Conditional.* This property is only present when the value of the event's `change.action` is `removed` _and_ the `removed_value` is an Asana resource. This will be only the `gid` and `resource_type` of the resource when the events come from webhooks; this will be the compact representation (and can have fields expanded with [opt_fields](/docs/inputoutput-options)) when using the [get events](/reference/getevents) endpoint.",
          jsonSchemaExamples: [{ gid: '12345', resource_type: 'user' }],
        }),
      ),
    }).annotate({
      description:
        'Information about the type of change that has occurred. This field is only present when the value of the property `action`, describing the action taken on the **resource**, is `changed`.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "An *event* is an object representing a change to a resource that was\nobserved by an event subscription or delivered asynchronously to\nthe target location of an active webhook.\n\nThe event may be triggered by a different `user` than the\nsubscriber. For example, if user A subscribes to a task and user B\nmodified it, the event's user will be user B. Note: Some events\nare generated by the system, and will have `null` as the user. API\nconsumers should make sure to handle this case.\n\nThe `resource` that triggered the event may be different from the one\nthat the events were requested for or the webhook is subscribed to. For\nexample, a subscription to a project will contain events for tasks\ncontained within the project.\n\n**Note:** pay close attention to the relationship between the fields\n`Event.action` and `Event.change.action`.\n`Event.action` represents the action taken on the resource\nitself, and `Event.change.action` represents how the information\nwithin the resource's fields have been modified.\n\nFor instance, consider these scenarios:\n\n\n* When at task is added to a project, `Event.action` will be\n`added`, `Event.parent` will be an object with the `id` and\n`type` of the project, and there will be no `change` field.\n\n\n* When an assignee is set on the task, `Event.parent` will be\n`null`, `Event.action` will be `changed`,\n`Event.change.action` will be `changed`, and `new_value` will\nbe an object with the user's `id` and `type`.\n\n\n* When a collaborator is added to the task, `Event.parent` will\nbe `null`, `Event.action` will be `changed`,\n`Event.change.action` will be `added`, and `added_value` will be\nan object with the user's `id` and `type`.",
  })
  .annotate({ identifier: 'EventResponse' })

export type EventResponse = Schema.Schema.Type<typeof EventResponseSchema>

export const GoalAddSubgoalRequestSchema = Schema.Struct({
  subgoal: Schema.String.annotate({
    description: 'The goal gid to add as subgoal to a parent goal',
    jsonSchemaExamples: ['1331'],
  }),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
}).annotate({ identifier: 'GoalAddSubgoalRequest' })

export type GoalAddSubgoalRequest = Schema.Schema.Type<typeof GoalAddSubgoalRequestSchema>

export const GoalAddSupportingWorkRequestSchema = Schema.Struct({
  supporting_work: Schema.String.annotate({
    description: 'The project/task/portfolio gid to add as supporting work for a goal',
    jsonSchemaExamples: ['1331'],
  }),
}).annotate({ identifier: 'GoalAddSupportingWorkRequest' })

export type GoalAddSupportingWorkRequest = Schema.Schema.Type<
  typeof GoalAddSupportingWorkRequestSchema
>

export const GoalBaseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['goal'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the goal.',
      jsonSchemaExamples: ['Grow web traffic by 30%'],
    }),
  ),
  html_notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The notes of the goal with formatting as HTML. See [rich text](/docs/rich-text).',
      jsonSchemaExamples: ['<body>Start building brand awareness.</body>'],
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Free-form textual information associated with the goal (i.e. its description).',
      jsonSchemaExamples: ['Start building brand awareness.'],
    }),
  ),
  due_on: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
      jsonSchemaExamples: ['2019-09-15'],
    }),
  ),
  start_on: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
      jsonSchemaExamples: ['2019-09-14'],
    }),
  ),
  is_workspace_level: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Conditional*. This property is only present when the `workspace` provided is an organization. Whether the goal belongs to the `workspace` (and is listed as part of the workspace’s goals) or not. If it isn’t a workspace-level goal, it is a team-level goal, and is associated with the goal’s team.',
      jsonSchemaExamples: [true],
    }),
  ),
  liked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the goal is liked by the authorized user, false if not.',
      jsonSchemaExamples: [false],
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'GoalBase' })

export type GoalBase = Schema.Schema.Type<typeof GoalBaseSchema>

export const GoalCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['goal'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the goal.',
      jsonSchemaExamples: ['Grow web traffic by 30%'],
    }),
  ),
  owner: Schema.optionalKey(
    (() => {
      const M0 = UserCompactSchema
      const M1 = Schema.NullOr(Schema.Struct({}))
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'GoalCompact' })

export type GoalCompact = Schema.Schema.Type<typeof GoalCompactSchema>

export const GoalMetricBaseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.Literal('number').annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
      jsonSchemaExamples: ['number'],
      readOnly: true,
    }),
  ),
  precision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '*Conditional*. Only relevant for goal metrics of type `Number`. This field dictates the number of places after the decimal to round to, i.e. 0 is integer values, 1 rounds to the nearest tenth, and so on. Must be between 0 and 6, inclusive.\nFor percentage format, this may be unintuitive, as a value of 0.25 has a precision of 0, while a value of 0.251 has a precision of 1. This is due to 0.25 being displayed as 25%.',
      jsonSchemaExamples: [2],
    }),
  ),
  unit: Schema.optionalKey(
    Schema.Literals(['none', 'currency', 'percentage']).annotate({
      description: 'A supported unit of measure for the goal metric, or none.',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ISO 4217 currency code to format this custom field. This will be null if the `unit` is not `currency`.',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  initial_number_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'This number is the start value of a goal metric of type number.',
      jsonSchemaExamples: [5.2],
    }),
  ),
  target_number_value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'This number is the end value of a goal metric of type number. This number cannot equal `initial_number_value`.',
      jsonSchemaExamples: [10.2],
    }),
  ),
  current_number_value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'This number is the current value of a goal metric of type number.',
      jsonSchemaExamples: [8.12],
    }),
  ),
  current_display_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This string is the current value of a goal metric of type string.',
      jsonSchemaExamples: ['8.12'],
      readOnly: true,
    }),
  ),
  progress_source: Schema.optionalKey(
    Schema.Literals([
      'manual',
      'subgoal_progress',
      'project_task_completion',
      'project_milestone_completion',
      'task_completion',
      'external',
    ]).annotate({
      description:
        "This field defines how the progress value of a goal metric is being calculated. A goal's progress can be provided manually by the user, calculated automatically from contributing subgoals, projects, or tasks, or managed by an integration with an external data source, such as Salesforce.",
      jsonSchemaExamples: ['manual'],
    }),
  ),
  is_custom_weight: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "*Conditional*. Only relevant if `metric.progress_source` is one of `subgoal_progress`, `project_task_completion`, `project_milestone_completion`, or `task_completion`. If true, we use the supporting object's custom weight to calculate the goal's progress. If false, we treat all supporting objects as equally weighted",
      jsonSchemaExamples: [false],
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'GoalMetricBase' })

export type GoalMetricBase = Schema.Schema.Type<typeof GoalMetricBaseSchema>

export const GoalRemoveSupportingRelationshipRequestSchema = Schema.Struct({
  supporting_resource: Schema.String.annotate({
    description:
      'The gid of the supporting resource to remove from the parent goal. Must be the gid of a goal, project, task, or portfolio.',
    jsonSchemaExamples: ['12345'],
  }),
}).annotate({ identifier: 'GoalRemoveSupportingRelationshipRequest' })

export type GoalRemoveSupportingRelationshipRequest = Schema.Schema.Type<
  typeof GoalRemoveSupportingRelationshipRequestSchema
>

export const GoalAddSupportingRelationshipRequestSchema = Schema.Struct({
  supporting_resource: Schema.String.annotate({
    description:
      'The gid of the supporting resource to add to the parent goal. Must be the gid of a goal, project, task, or portfolio.',
    jsonSchemaExamples: ['12345'],
  }),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of a subgoal of this parent goal. The new subgoal will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified. Currently only supported when adding a subgoal.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  contribution_weight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Defines how much the supporting goal’s progress contributes to the parent goal’s overall progress. When used with automatically calculated [Goal Metrics](/reference/creategoalmetric) (such as `progress_source = subgoal_progress`), this value must be greater than 0 for the subgoal to count toward the parent goal’s progress.\nAccepts a number between 0 and 1 (inclusive). Defaults to `0`.',
      jsonSchemaExamples: [0],
    }),
  ),
}).annotate({ identifier: 'GoalAddSupportingRelationshipRequest' })

export type GoalAddSupportingRelationshipRequest = Schema.Schema.Type<
  typeof GoalAddSupportingRelationshipRequestSchema
>

export const GoalMetricCurrentValueRequestSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  current_number_value: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '*Conditional*. This number is the current value of a goal metric of type number.',
      jsonSchemaExamples: [8.12],
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'GoalMetricCurrentValueRequest' })

export type GoalMetricCurrentValueRequest = Schema.Schema.Type<
  typeof GoalMetricCurrentValueRequestSchema
>

export const GoalMetricRequestSchema = GoalMetricBaseSchema

export type GoalMetricRequest = Schema.Schema.Type<typeof GoalMetricRequestSchema>

export const GoalRemoveSubgoalRequestSchema = Schema.Struct({
  subgoal: Schema.String.annotate({
    description: 'The goal gid to remove as subgoal from the parent goal',
    jsonSchemaExamples: ['1331'],
  }),
}).annotate({ identifier: 'GoalRemoveSubgoalRequest' })

export type GoalRemoveSubgoalRequest = Schema.Schema.Type<typeof GoalRemoveSubgoalRequestSchema>

export const GoalRequestBaseSchema = (() => {
  const M0 = GoalBaseSchema
  const M1 = Schema.Struct({
    team: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `gid` of a workspace.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    time_period: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The `gid` of a time period.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    owner: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The `gid` of a user.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalRequestBase' })

export type GoalRequestBase = Schema.Schema.Type<typeof GoalRequestBaseSchema>

export const GoalRequestSchema = (() => {
  const M0 = GoalRequestBaseSchema
  const M1 = Schema.Struct({
    followers: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'The `gid` of a user.' })).annotate({
        jsonSchemaExamples: [['12345']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalRequest' })

export type GoalRequest = Schema.Schema.Type<typeof GoalRequestSchema>

export const GoalUpdateRequestSchema = (() => {
  const M0 = GoalRequestBaseSchema
  const M1 = Schema.Struct({
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
        jsonSchemaExamples: ['green'],
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        jsonSchemaExamples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
      }),
    ),
    html_custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        jsonSchemaExamples: [
          {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
        ],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalUpdateRequest' })

export type GoalUpdateRequest = Schema.Schema.Type<typeof GoalUpdateRequestSchema>

export const LikeSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the object, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(UserCompactSchema),
})
  .annotate({ description: "An object to represent a user's like." })
  .annotate({ identifier: 'Like' })

export type Like = Schema.Schema.Type<typeof LikeSchema>

export const TeamCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['team'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the team.',
      jsonSchemaExamples: ['Marketing'],
    }),
  ),
})
  .annotate({
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>teams:read</code></p>\n\nA *team* is used to group related projects and people together within an organization. Each project in an organization is associated with a team.',
  })
  .annotate({ identifier: 'TeamCompact' })

export type TeamCompact = Schema.Schema.Type<typeof TeamCompactSchema>

export const TimePeriodCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['time_period'],
      readOnly: true,
    }),
  ),
  end_on: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized end date of the time period in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2019-09-14'],
    }),
  ),
  start_on: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized start date of the time period in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2019-09-13'],
    }),
  ),
  period: Schema.optionalKey(
    Schema.Literals(['FY', 'H1', 'H2', 'Q1', 'Q2', 'Q3', 'Q4']).annotate({
      description: 'The cadence and index of the time period.',
      jsonSchemaExamples: ['Q1'],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the cadence code and the fiscal year.',
      jsonSchemaExamples: ['Q1 FY22'],
    }),
  ),
})
  .annotate({
    description:
      '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_periods:read</code></p>\n\nA generic Asana Resource, containing a globally unique identifier.',
  })
  .annotate({ identifier: 'TimePeriodCompact' })

export type TimePeriodCompact = Schema.Schema.Type<typeof TimePeriodCompactSchema>

export const StatusUpdateCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['status_update'],
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the status update.',
      jsonSchemaExamples: ['Status Update - Jun 15'],
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.Literals([
      'project_status_update',
      'portfolio_status_update',
      'goal_status_update',
    ]).annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.\nThe `resource_subtype`s for `status` objects represent the type of their parent.',
      jsonSchemaExamples: ['project_status_update'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "A *status update* is an update on the progress of a particular project, portfolio, or goal, and is sent out to all of its parent's followers when created. These updates include both text describing the update and a `status_type` intended to represent the overall state of the object.",
  })
  .annotate({ identifier: 'StatusUpdateCompact' })

export type StatusUpdateCompact = Schema.Schema.Type<typeof StatusUpdateCompactSchema>

export const GoalResponseSchema = (() => {
  const M0 = GoalBaseSchema
  const M1 = Schema.Struct({
    likes: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description: 'Array of likes for users who have liked this goal.',
        readOnly: true,
      }),
    ),
    num_likes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of users who have liked this goal.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    team: Schema.optionalKey(
      (() => {
        const M0 = TeamCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            '*Conditional*. This property is only present when the `workspace` provided is an organization.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({})
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: 'Array of users who are members of this goal.',
      }),
    ),
    time_period: Schema.optionalKey(
      (() => {
        const M0 = TimePeriodCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({}))
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    metric: Schema.optionalKey(
      (() => {
        const M0 = GoalMetricBaseSchema
        const M1 = Schema.NullOr(
          Schema.Struct({
            can_manage: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  '*Conditional*. Only relevant for `progress_source` of type `external`. This boolean indicates whether the requester has the ability to update the current value of this metric. This returns `true` if the external metric was created by the requester, `false` otherwise.',
                jsonSchemaExamples: [true],
                readOnly: true,
              }),
            ),
          }),
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    owner: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({}))
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    current_status_update: Schema.optionalKey(
      (() => {
        const M0 = StatusUpdateCompactSchema
        const M1 = Schema.NullOr(Schema.Unknown).annotate({
          description: 'The latest `status_update` posted to this goal.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The current status of this goal. When the goal is open, its status can be `green`, `yellow`, and `red` to reflect "On Track", "At Risk", and "Off Track", respectively. When the goal is closed, the value can be `missed`, `achieved`, `partial`, or `dropped`.\n*Note* you can only write to this property if `metric` is set.',
        jsonSchemaExamples: ['green'],
        readOnly: true,
      }),
    ),
    privacy_setting: Schema.optionalKey(
      Schema.Literals(['public_to_workspace', 'members_only']).annotate({
        description: 'The privacy setting of the goal.',
        jsonSchemaExamples: ['public_to_workspace'],
      }),
    ),
    default_access_level: Schema.optionalKey(
      Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
        description: 'The default access level when inviting new members to the goal',
        jsonSchemaExamples: ['editor'],
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldCompactSchema).annotate({
        description:
          'Array of custom field values applied directly to the goal itself. These represent the values set on the goal, not the fields available for items in the goal.',
      }),
    ),
    custom_field_settings: Schema.optionalKey(
      Schema.Array(CustomFieldSettingResponseSchema).annotate({
        description:
          'Array of custom field definitions that are enabled for the goal. These represent which custom fields are available to be used on items within the goal, but do not include any values.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalResponse' })

export type GoalResponse = Schema.Schema.Type<typeof GoalResponseSchema>

export const GoalRelationshipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['goal_relationship'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.Literals(['subgoal', 'supporting_work']).annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
      jsonSchemaExamples: ['subgoal'],
      readOnly: true,
    }),
  ),
  supporting_resource: Schema.optionalKey(
    (() => {
      const M0 = ProjectCompactSchema
      const M1 = Schema.Struct({}).annotate({
        description:
          'The supporting resource that supports the goal. This can be either a project, task, portfolio, or goal.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  contribution_weight: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The weight that the supporting resource's progress contributes to the supported goal's progress. This can be 0, 1, or any value in between.",
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({
    description:
      'A *goal relationship* is an object representing the relationship between a goal and another goal, a project, a task, or a portfolio.',
  })
  .annotate({ identifier: 'GoalRelationshipCompact' })

export type GoalRelationshipCompact = Schema.Schema.Type<typeof GoalRelationshipCompactSchema>

export const GoalRelationshipBaseSchema = (() => {
  const M0 = GoalRelationshipCompactSchema
  const M1 = Schema.Struct({
    supported_goal: Schema.optionalKey(
      (() => {
        const M0 = GoalCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The goal that the supporting resource supports.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalRelationshipBase' })

export type GoalRelationshipBase = Schema.Schema.Type<typeof GoalRelationshipBaseSchema>

export const GoalRelationshipRequestSchema = (() => {
  const M0 = GoalRelationshipBaseSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalRelationshipRequest' })

export type GoalRelationshipRequest = Schema.Schema.Type<typeof GoalRelationshipRequestSchema>

export const GoalRelationshipResponseSchema = (() => {
  const M0 = GoalRelationshipBaseSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalRelationshipResponse' })

export type GoalRelationshipResponse = Schema.Schema.Type<typeof GoalRelationshipResponseSchema>

export const PortfolioCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['portfolio'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the portfolio.',
      jsonSchemaExamples: ['Bug Portfolio'],
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.Literals(['default_portfolio', 'custom']).annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
      jsonSchemaExamples: ['default_portfolio'],
    }),
  ),
})
  .annotate({
    description:
      'A *portfolio* gives a high-level overview of the status of multiple initiatives in Asana. Portfolios provide a dashboard overview of the state of multiple projects, including a progress report and the most recent [project status](/reference/project-statuses) update.\nPortfolios have some restrictions on size. Each portfolio has a max of 1500 items and, like projects, a max of 20 custom fields.',
  })
  .annotate({ identifier: 'PortfolioCompact' })

export type PortfolioCompact = Schema.Schema.Type<typeof PortfolioCompactSchema>

export const ProjectTemplateCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['project_template'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the project template.',
      jsonSchemaExamples: ['Packing list'],
    }),
  ),
})
  .annotate({
    description:
      'A *project template* is an object that allows new projects to be created with a predefined setup, which may include tasks, sections, Rules, etc. It simplifies the process of running a workflow that involves a similar set of work every time.',
  })
  .annotate({ identifier: 'ProjectTemplateCompact' })

export type ProjectTemplateCompact = Schema.Schema.Type<typeof ProjectTemplateCompactSchema>

export const GraphExportCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['graph_export'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which this resource was created.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  download_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'Download this URL to retrieve the full export\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
      jsonSchemaExamples: [
        'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
      ],
      readOnly: true,
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which this resource was completed.',
      jsonSchemaExamples: ['2012-02-22T03:06:58.147Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A *graph_export* object represents a request to export the data starting from a parent object',
  })
  .annotate({ identifier: 'GraphExportCompact' })

export type GraphExportCompact = Schema.Schema.Type<typeof GraphExportCompactSchema>

export const ResourceExportCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['export_request'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which the resource export object was created.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  download_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'Download this URL to retrieve the full export\nin [JSON Lines](https://jsonlines.org/) format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or failed.*',
      jsonSchemaExamples: [
        'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/object_export/7588024658887731/download/ object_export_2563645399633793_7588024658887731_2023018-201726.jsonl.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Credential=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host',
      ],
      readOnly: true,
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which this resource was completed. This will be null if the export is still in progress.',
      jsonSchemaExamples: ['2012-02-22T03:06:58.147Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A *resource_export* object represents a request to bulk export objects for one or more resources.',
  })
  .annotate({ identifier: 'ResourceExportCompact' })

export type ResourceExportCompact = Schema.Schema.Type<typeof ResourceExportCompactSchema>

export const JobCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['job'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
      jsonSchemaExamples: ['duplicate_task'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['not_started', 'in_progress', 'succeeded', 'failed']).annotate({
      description: 'The current status of this job.',
      jsonSchemaExamples: ['in_progress'],
      readOnly: true,
    }),
  ),
  dates_rollup_progress: Schema.optionalKey(
    Schema.Struct({
      updated_tasks: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'The number of tasks whose dates have been reconciled so far.',
          jsonSchemaExamples: [12],
          readOnly: true,
        }),
      ),
      total_tasks: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'The total number of tasks discovered for reconciliation so far. This value may increase while the job is running and is final when the job completes.',
          jsonSchemaExamples: [40],
          readOnly: true,
        }),
      ),
    }).annotate({
      description:
        'Progress of a subtask date rollup job. Only present on project rollup jobs; the object is empty until the job discovers tasks to reconcile.',
      readOnly: true,
    }),
  ),
  new_portfolio: Schema.optionalKey(PortfolioCompactSchema),
  new_project: Schema.optionalKey(ProjectCompactSchema),
  new_task: Schema.optionalKey(
    (() => {
      const M0 = TaskCompactSchema
      const M1 = Schema.NullOr(Schema.Struct({}))
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  new_project_template: Schema.optionalKey(ProjectTemplateCompactSchema),
  new_graph_export: Schema.optionalKey(GraphExportCompactSchema),
  new_resource_export: Schema.optionalKey(ResourceExportCompactSchema),
})
  .annotate({
    description: 'A *job* is an object representing a process that handles asynchronous work.',
  })
  .annotate({ identifier: 'JobCompact' })

export type JobCompact = Schema.Schema.Type<typeof JobCompactSchema>

export const JobBaseSchema = JobCompactSchema

export type JobBase = Schema.Schema.Type<typeof JobBaseSchema>

export const JobResponseSchema = JobCompactSchema

export type JobResponse = Schema.Schema.Type<typeof JobResponseSchema>

export const MarkNotificationsRequestSchema = Schema.Struct({
  workspace: Schema.String.annotate({
    description: 'GID of the workspace used to route the request.',
    jsonSchemaExamples: ['31326'],
  }),
  notification_gids: Schema.Array(
    Schema.String.annotate({ description: 'The `gid` of a notification.' }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(50))
    .annotate({
      description:
        'The notifications to update. Between 1 and 50 GIDs may be supplied, and duplicate GIDs are ignored.',
      jsonSchemaExamples: [['1234567890', '1234567891']],
    }),
}).annotate({ identifier: 'MarkNotificationsRequest' })

export type MarkNotificationsRequest = Schema.Schema.Type<typeof MarkNotificationsRequestSchema>

export const MarkNotificationsResponseSchema = Schema.Struct({
  failed_gids: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The `gid` of a notification that failed to update.' }),
    ).annotate({
      description:
        'The GIDs from notification_gids that could not be updated, for example because the notification does not exist, does not belong to the caller, or has been deleted. GIDs not listed here were updated successfully. Empty when every GID succeeded.',
      jsonSchemaExamples: [['1234567891']],
    }),
  ),
}).annotate({ identifier: 'MarkNotificationsResponse' })

export type MarkNotificationsResponse = Schema.Schema.Type<typeof MarkNotificationsResponseSchema>

export const MemberCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the member (team or user)',
      jsonSchemaExamples: ['user'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the member',
      jsonSchemaExamples: ['Greg Sanchez'],
    }),
  ),
})
  .annotate({ description: 'A *member* object represents either a team or user.' })
  .annotate({ identifier: 'MemberCompact' })

export type MemberCompact = Schema.Schema.Type<typeof MemberCompactSchema>

export const GoalMembershipBaseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['membership'],
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of membership.',
      jsonSchemaExamples: ['goal_membership'],
      readOnly: true,
    }),
  ),
  member: Schema.optionalKey(MemberCompactSchema),
  parent: Schema.optionalKey(
    (() => {
      const M0 = GoalCompactSchema
      const M1 = Schema.Struct({}).annotate({ readOnly: true })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['commenter', 'editor']).annotate({
      description: '*Deprecated: Describes if the member is a commenter or editor in goal.*',
      jsonSchemaExamples: ['editor'],
      jsonSchemaDeprecated: true,
    }),
  ),
  access_level: Schema.optionalKey(
    Schema.Literals(['viewer', 'commenter', 'editor', 'admin']).annotate({
      description:
        '"Describes the membership access level for the goal. This is preferred over role."',
      jsonSchemaExamples: ['editor'],
    }),
  ),
  goal: Schema.optionalKey(
    (() => {
      const M0 = GoalCompactSchema
      const M1 = Schema.Struct({}).annotate({
        description:
          '*Deprecated: new integrations should prefer the `parent` field.* A *Goal* is an object in the goal-tracking system that helps your organization drive measurable results.',
        jsonSchemaDeprecated: true,
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: "This object represents a user's connection to a goal." })
  .annotate({ identifier: 'GoalMembershipBase' })

export type GoalMembershipBase = Schema.Schema.Type<typeof GoalMembershipBaseSchema>

export const GoalMembershipCompactSchema = (() => {
  const M0 = GoalMembershipBaseSchema
  const M1 = Schema.Struct({
    is_commenter: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is comment only in goal. This field is deprecated and will always be null.',
        jsonSchemaExamples: [false],
        jsonSchemaDeprecated: true,
        readOnly: true,
      }),
    ),
    is_editor: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Deprecated: new integrations should prefer the `access_level` field.* Describes if the member is editor in goal. This field is deprecated and will always be null.',
        jsonSchemaExamples: [false],
        jsonSchemaDeprecated: true,
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalMembershipCompact' })

export type GoalMembershipCompact = Schema.Schema.Type<typeof GoalMembershipCompactSchema>

export const ProjectMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['project_membership'],
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    ProjectCompactSchema.annotate({
      description: '[Opt In](/docs/inputoutput-options). The project the user is a member of.',
    }),
  ),
  member: Schema.optionalKey(
    MemberCompactSchema.annotate({ description: 'Member can be a user or a team.' }),
  ),
  access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
      description:
        'Whether the member has admin, editor, commenter, or viewer access to the project.',
      jsonSchemaExamples: ['admin'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "This object describes a team or a user's membership to a project including their level of access (Admin, Editor, Commenter, or Viewer).",
  })
  .annotate({ identifier: 'ProjectMembershipCompact' })

export type ProjectMembershipCompact = Schema.Schema.Type<typeof ProjectMembershipCompactSchema>

export const ProjectMembershipCompactResponseSchema = (() => {
  const M0 = ProjectMembershipCompactSchema
  const M1 = Schema.Struct({
    resource_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The base type of this resource.',
        jsonSchemaExamples: ['membership'],
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Type of the membership.',
        jsonSchemaExamples: ['project_membership'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectMembershipCompactResponse' })

export type ProjectMembershipCompactResponse = Schema.Schema.Type<
  typeof ProjectMembershipCompactResponseSchema
>

export const PortfolioMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['portfolio_membership'],
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(
    PortfolioCompactSchema.annotate({ description: 'The portfolio the user is a member of.' }),
  ),
  member: Schema.optionalKey(
    MemberCompactSchema.annotate({ description: 'Member can be a user or a team.' }),
  ),
  access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'viewer']).annotate({
      description:
        'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
      jsonSchemaExamples: ['admin'],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'This object determines if a user is a member of a portfolio.' })
  .annotate({ identifier: 'PortfolioMembershipCompact' })

export type PortfolioMembershipCompact = Schema.Schema.Type<typeof PortfolioMembershipCompactSchema>

export const PortfolioMembershipCompactResponseSchema = (() => {
  const M0 = PortfolioMembershipCompactSchema
  const M1 = Schema.Struct({
    resource_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The base type of this resource.',
        jsonSchemaExamples: ['membership'],
      }),
    ),
    resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Type of the membership.',
        jsonSchemaExamples: ['portfolio_membership'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PortfolioMembershipCompactResponse' })

export type PortfolioMembershipCompactResponse = Schema.Schema.Type<
  typeof PortfolioMembershipCompactResponseSchema
>

export const CustomFieldMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['custom_field_membership'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the membership.',
      jsonSchemaExamples: ['custom_field_membership'],
    }),
  ),
  parent: Schema.optionalKey(
    CustomFieldCompactSchema.annotate({
      description: 'The custom field the user or team is a member of.',
    }),
  ),
  member: Schema.optionalKey(
    MemberCompactSchema.annotate({ description: 'Member can be a user or a team.' }),
  ),
  access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'user']).annotate({
      description: 'Whether the member has admin, editor, or user access to the custom field.',
      jsonSchemaExamples: ['admin'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "This object describes a user or team's membership to a custom field including their level of access (Admin, Editor, or User).",
  })
  .annotate({ identifier: 'CustomFieldMembershipCompact' })

export type CustomFieldMembershipCompact = Schema.Schema.Type<
  typeof CustomFieldMembershipCompactSchema
>

export const CustomTypeMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['custom_type_membership'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the membership.',
      jsonSchemaExamples: ['custom_type_membership'],
    }),
  ),
  parent: Schema.optionalKey(
    CustomTypeCompactSchema.annotate({
      description: 'The custom type the user or team is a member of.',
    }),
  ),
  member: Schema.optionalKey(
    MemberCompactSchema.annotate({ description: 'Member can be a user or a team.' }),
  ),
  access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'user', 'viewer']).annotate({
      description:
        'Whether the member has admin, editor, user, or viewer access to the custom type.',
      jsonSchemaExamples: ['admin'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "This object describes a user or team's membership to a custom type including their level of access (Admin, Editor, User, or Viewer).",
  })
  .annotate({ identifier: 'CustomTypeMembershipCompact' })

export type CustomTypeMembershipCompact = Schema.Schema.Type<
  typeof CustomTypeMembershipCompactSchema
>

export const TableCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['table'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the table.',
      jsonSchemaExamples: ['Vendor contracts'],
    }),
  ),
})
  .annotate({
    description:
      'A *table* is a container for structured records (rows), with columns defined by custom field settings.',
  })
  .annotate({ identifier: 'TableCompact' })

export type TableCompact = Schema.Schema.Type<typeof TableCompactSchema>

export const TableMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['membership'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the membership.',
      jsonSchemaExamples: ['table_membership'],
    }),
  ),
  parent: Schema.optionalKey(
    TableCompactSchema.annotate({ description: 'The table the user or team is a member of.' }),
  ),
  member: Schema.optionalKey(
    MemberCompactSchema.annotate({ description: 'Member can be a user or a team.' }),
  ),
  access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
      description: "The member's access level in the table.",
      jsonSchemaExamples: ['viewer'],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: "A user or team's membership in a table." })
  .annotate({ identifier: 'TableMembershipCompact' })

export type TableMembershipCompact = Schema.Schema.Type<typeof TableMembershipCompactSchema>

export const RecordItemCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['record'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the record.',
      jsonSchemaExamples: ['Q3 renewal'],
    }),
  ),
})
  .annotate({
    description:
      "A *record* is a single row in a table. Fields on a record are backed by the table's custom field settings.",
  })
  .annotate({ identifier: 'RecordItemCompact' })

export type RecordItemCompact = Schema.Schema.Type<typeof RecordItemCompactSchema>

export const RecordMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['membership'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the membership.',
      jsonSchemaExamples: ['record_membership'],
    }),
  ),
  parent: Schema.optionalKey(
    RecordItemCompactSchema.annotate({
      description: 'The record the user or team is a member of.',
    }),
  ),
  member: Schema.optionalKey(
    MemberCompactSchema.annotate({ description: 'Member can be a user or a team.' }),
  ),
  access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
      description: "The member's access level in the record.",
      jsonSchemaExamples: ['viewer'],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: "A user or team's membership in a record." })
  .annotate({ identifier: 'RecordMembershipCompact' })

export type RecordMembershipCompact = Schema.Schema.Type<typeof RecordMembershipCompactSchema>

export const MembershipCompactSchema = Schema.Union([
  GoalMembershipCompactSchema,
  ProjectMembershipCompactResponseSchema,
  PortfolioMembershipCompactResponseSchema,
  CustomFieldMembershipCompactSchema,
  CustomTypeMembershipCompactSchema,
  TableMembershipCompactSchema,
  RecordMembershipCompactSchema,
]).annotate({ identifier: 'MembershipCompact' })

export type MembershipCompact = Schema.Schema.Type<typeof MembershipCompactSchema>

export const ModifyDependenciesRequestSchema = Schema.Struct({
  dependencies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of task gids that a task depends on.',
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [{ dependencies: ['133713', '184253'] }] })
  .annotate({ identifier: 'ModifyDependenciesRequest' })

export type ModifyDependenciesRequest = Schema.Schema.Type<typeof ModifyDependenciesRequestSchema>

export const ModifyDependentsRequestSchema = Schema.Struct({
  dependents: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of task gids that are dependents of the given task.',
    }),
  ),
})
  .annotate({
    description: 'A set of dependent tasks.',
    jsonSchemaExamples: [{ dependents: ['133713', '184253'] }],
  })
  .annotate({ identifier: 'ModifyDependentsRequest' })

export type ModifyDependentsRequest = Schema.Schema.Type<typeof ModifyDependentsRequestSchema>

export const NextPageSchema = Schema.NullOr(
  Schema.Struct({
    offset: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Pagination offset for the request.',
        jsonSchemaExamples: ['eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9'],
        readOnly: true,
      }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A relative path containing the query parameters to fetch for next_page',
        jsonSchemaExamples: [
          '/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
        ],
        readOnly: true,
      }),
    ),
    uri: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A full uri containing the query parameters to fetch for next_page',
        jsonSchemaExamples: [
          'https://app.asana.com/api/1.0/tasks/12345/attachments?limit=2&offset=eyJ0eXAiOJiKV1iQLCJhbGciOiJIUzI1NiJ9',
        ],
        readOnly: true,
      }),
    ),
  }),
)
  .annotate({
    description:
      '*Conditional*. This property is only present when a limit query parameter is provided in the request. When making a paginated request, the API will return a number of results as specified by the limit parameter. If more results exist, then the response will contain a next_page attribute, which will include an offset, a relative path attribute, and a full uri attribute. If there are no more pages available, next_page will be null and no offset will be provided. Note that an offset token will expire after some time, as data may have changed.',
  })
  .annotate({ identifier: 'NextPage' })

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const NotificationCompactSchema = Schema.Struct({
  gid: Schema.String.annotate({
    description: 'Globally unique identifier of the resource, as a string.',
    jsonSchemaExamples: ['12345'],
    readOnly: true,
  }),
  resource_type: Schema.String.annotate({
    description: 'The base type of this resource.',
    jsonSchemaExamples: ['notification'],
    readOnly: true,
  }),
})
  .annotate({
    description:
      'A *notification* is a recipient-specific record generated for the authenticated user when a story they should be notified about occurs in Asana. Multiple notifications can refer to the same underlying story, one per eligible recipient.',
  })
  .annotate({ identifier: 'NotificationCompact' })

export type NotificationCompact = Schema.Schema.Type<typeof NotificationCompactSchema>

export const NotificationBaseSchema = NotificationCompactSchema

export type NotificationBase = Schema.Schema.Type<typeof NotificationBaseSchema>

export const StoryCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['story'],
      readOnly: true,
    }),
  ),
  comment_gid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  anchor_gid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which this resource was created.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  created_by: Schema.optionalKey(UserCompactSchema),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
      jsonSchemaExamples: ['comment_added'],
      readOnly: true,
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Create-only*. Human-readable text for the story or comment.\nThis will not include the name of the creator.\n*Note: This is not guaranteed to be stable for a given type of story. For example, text for a reassignment may not always say “assigned to …” as the text for a story can both be edited and change based on the language settings of the user making the request.*\nUse the `resource_subtype` property to discover the action that created the story.',
      jsonSchemaExamples: ['marked today'],
    }),
  ),
})
  .annotate({
    description: 'A story represents an activity associated with an object in the Asana system.',
  })
  .annotate({ identifier: 'StoryCompact' })

export type StoryCompact = Schema.Schema.Type<typeof StoryCompactSchema>

export const NotificationResponseSchema = (() => {
  const M0 = NotificationBaseSchema
  const M1 = Schema.Struct({
    priority_classification: Schema.Literal('unclassified').annotate({
      description: "The notification's Priority classification.",
      jsonSchemaExamples: ['unclassified'],
      readOnly: true,
    }),
    story_resource_subtype: Schema.String.annotate({
      description: 'The stable public subtype of the Story that produced the notification.',
      jsonSchemaExamples: ['comment_added'],
      readOnly: true,
    }),
    work_objects: Schema.Array(AsanaNamedResourceSchema).annotate({
      description:
        'Work referenced by the notification. Each entry is a compact representation of the underlying Asana resource.',
      readOnly: true,
    }),
    story: Schema.NullOr(StoryCompactSchema).annotate({
      description:
        'The Story that produced the notification. This is `null` when the activity is not exposed through the Stories API.',
      readOnly: true,
    }),
    created_by: (() => {
      const M0 = AsanaNamedResourceSchema
      const M1 = Schema.NullOr(Schema.Struct({})).annotate({
        description:
          'The computed actor responsible for the underlying activity, or `null` when no actor is available.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which the notification was created.',
      jsonSchemaExamples: ['2026-08-20T18:42:31.123Z'],
      readOnly: true,
    }),
    is_read: Schema.Boolean.annotate({
      description: "Whether the notification is effectively read in the user's Inbox.",
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'NotificationResponse' })

export type NotificationResponse = Schema.Schema.Type<typeof NotificationResponseSchema>

export const OooEntryBaseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['ooo_entry'],
      readOnly: true,
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The day on which the OOO entry starts.',
      jsonSchemaExamples: ['2024-01-01'],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The day on which the OOO entry ends.',
      jsonSchemaExamples: ['2024-01-15'],
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'OooEntryBase' })

export type OooEntryBase = Schema.Schema.Type<typeof OooEntryBaseSchema>

export const OooEntryResponseSchema = (() => {
  const M0 = OooEntryBaseSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(
      UserCompactSchema.annotate({ description: 'The user who is out of office.' }),
    ),
    created_by: Schema.optionalKey(
      UserCompactSchema.annotate({ description: 'The user who created the OOO entry.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OooEntryResponse' })

export type OooEntryResponse = Schema.Schema.Type<typeof OooEntryResponseSchema>

export const OooEntryCreateRequestSchema = (() => {
  const M0 = OooEntryBaseSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Globally unique identifier for the user who is out of office.',
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Globally unique identifier for the workspace.',
        jsonSchemaExamples: ['98765'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OooEntryCreateRequest' })

export type OooEntryCreateRequest = Schema.Schema.Type<typeof OooEntryCreateRequestSchema>

export const OooEntryUpdateRequestSchema = OooEntryBaseSchema

export type OooEntryUpdateRequest = Schema.Schema.Type<typeof OooEntryUpdateRequestSchema>

export const OrganizationExportCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['organization_export'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which this resource was created.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  download_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'Download this URL to retrieve the full export of the organization\nin JSON format. It will be compressed in a gzip (.gz) container.\n\n*Note: May be null if the export is still in progress or\nfailed.  If present, this URL may only be valid for 1 hour from\nthe time of retrieval. You should avoid persisting this URL\nsomewhere and rather refresh on demand to ensure you do not keep\nstale URLs.*',
      jsonSchemaExamples: [
        'https://asana-export-us-east-1.s3.us-east-1.amazonaws.com/2563645399633793/domain_export/7588024658887731/download/ domain_export_2563645399633793_7588024658887731_2023018-201726.json.gz?X-Amz-Algorithm=AWS4-HMAC-SHA256& X-Amz-Content-Sha256=xxxxxxxx&X-Amz-Date=xxxxxxxx&X-Amz-Expires=300&X-Amz-Security-Token=xxxxxxxx& X-Amz-Signature=xxxxxxxx&X-Amz-SignedHeaders=host&x-id=GetObject#_=_',
      ],
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['pending', 'started', 'finished', 'error']).annotate({
      description: 'The current state of the export.',
      jsonSchemaExamples: ['started'],
      readOnly: true,
    }),
  ),
  organization: Schema.optionalKey(WorkspaceCompactSchema),
})
  .annotate({
    description:
      'An *organization_export* object represents a request to export the complete data of an Organization in JSON format.',
  })
  .annotate({ identifier: 'OrganizationExportCompact' })

export type OrganizationExportCompact = Schema.Schema.Type<typeof OrganizationExportCompactSchema>

export const OrganizationExportBaseSchema = OrganizationExportCompactSchema

export type OrganizationExportBase = Schema.Schema.Type<typeof OrganizationExportBaseSchema>

export const OrganizationExportRequestSchema = Schema.Struct({
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier for the workspace or organization.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
})
  .annotate({
    description:
      'An *organization_export* request starts a job to export the complete data of the given Organization.',
  })
  .annotate({ identifier: 'OrganizationExportRequest' })

export type OrganizationExportRequest = Schema.Schema.Type<typeof OrganizationExportRequestSchema>

export const OrganizationExportResponseSchema = OrganizationExportCompactSchema

export type OrganizationExportResponse = Schema.Schema.Type<typeof OrganizationExportResponseSchema>

export const PortfolioAddItemRequestSchema = Schema.Struct({
  item: Schema.String.annotate({
    description: 'The item to add to the portfolio.',
    jsonSchemaExamples: ['1331'],
  }),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of an item in this portfolio. The new item will be added before the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An id of an item in this portfolio. The new item will be added after the one specified here. `insert_before` and `insert_after` parameters cannot both be specified.',
      jsonSchemaExamples: ['1331'],
    }),
  ),
}).annotate({ identifier: 'PortfolioAddItemRequest' })

export type PortfolioAddItemRequest = Schema.Schema.Type<typeof PortfolioAddItemRequestSchema>

export const PortfolioBaseSchema = (() => {
  const M0 = PortfolioCompactSchema
  const M1 = Schema.Struct({
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '[Opt In](/docs/inputoutput-options). True if the portfolio is archived, false if not. Archived portfolios do not show in the UI by default and may be treated differently for queries.',
        jsonSchemaExamples: [false],
      }),
    ),
    color: Schema.optionalKey(
      Schema.Literals([
        'dark-pink',
        'dark-green',
        'dark-blue',
        'dark-red',
        'dark-teal',
        'dark-brown',
        'dark-orange',
        'dark-purple',
        'dark-warm-gray',
        'light-pink',
        'light-green',
        'light-blue',
        'light-red',
        'light-teal',
        'light-brown',
        'light-orange',
        'light-purple',
        'light-warm-gray',
      ]).annotate({ description: 'Color of the portfolio.', jsonSchemaExamples: ['light-green'] }),
    ),
    start_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which work for this portfolio begins, or null if the portfolio has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
        jsonSchemaExamples: ['2019-09-14'],
      }),
    ),
    due_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which this portfolio is due. This takes a date with format YYYY-MM-DD.',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    default_access_level: Schema.optionalKey(
      Schema.Literals(['admin', 'editor', 'viewer']).annotate({
        description: 'The default access level when inviting new members to the portfolio',
        jsonSchemaExamples: ['viewer'],
      }),
    ),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Defines whether the portfolio is public to its workspace members. `true` if the portfolio is public to workspace members, `false` if it's visible only to members of the portfolio. New portfolios are private by default.",
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PortfolioBase' })

export type PortfolioBase = Schema.Schema.Type<typeof PortfolioBaseSchema>

export const PortfolioMembershipBaseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipBase = Schema.Schema.Type<typeof PortfolioMembershipBaseSchema>

export const DeprecatedPortfolioMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['portfolio_membership'],
      readOnly: true,
    }),
  ),
  portfolio: Schema.optionalKey(
    PortfolioCompactSchema.annotate({
      description: '[Opt In](/docs/inputoutput-options). The portfolio the user is a member of.',
    }),
  ),
  user: Schema.optionalKey(UserCompactSchema),
  access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'viewer']).annotate({
      description:
        'Whether the member has admin, editor, or viewer access to the portfolio. Portfolios do not support commenter access yet.',
      jsonSchemaExamples: ['admin'],
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'This object determines if a user is a member of a portfolio.' })
  .annotate({ identifier: 'DeprecatedPortfolioMembershipCompact' })

export type DeprecatedPortfolioMembershipCompact = Schema.Schema.Type<
  typeof DeprecatedPortfolioMembershipCompactSchema
>

export const DeprecatedPortfolioMembershipBaseSchema = DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipBase = Schema.Schema.Type<
  typeof DeprecatedPortfolioMembershipBaseSchema
>

export const DeprecatedPortfolioMembershipResponseSchema =
  DeprecatedPortfolioMembershipCompactSchema

export type DeprecatedPortfolioMembershipResponse = Schema.Schema.Type<
  typeof DeprecatedPortfolioMembershipResponseSchema
>

export const PortfolioMembershipResponseSchema = PortfolioMembershipCompactSchema

export type PortfolioMembershipResponse = Schema.Schema.Type<
  typeof PortfolioMembershipResponseSchema
>

export const PortfolioRemoveItemRequestSchema = Schema.Struct({
  item: Schema.String.annotate({
    description: 'The item to remove from the portfolio.',
    jsonSchemaExamples: ['1331'],
  }),
}).annotate({ identifier: 'PortfolioRemoveItemRequest' })

export type PortfolioRemoveItemRequest = Schema.Schema.Type<typeof PortfolioRemoveItemRequestSchema>

export const PortfolioRequestSchema = (() => {
  const M0 = PortfolioBaseSchema
  const M1 = Schema.Struct({
    workspace: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Create-only*. The workspace or organization that the portfolio belongs to.',
        jsonSchemaExamples: ['167589'],
      }),
    ),
    custom_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PortfolioRequest' })

export type PortfolioRequest = Schema.Schema.Type<typeof PortfolioRequestSchema>

export const PortfolioUpdateRequestSchema = (() => {
  const M0 = PortfolioBaseSchema
  const M1 = Schema.Struct({
    custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        jsonSchemaExamples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
      }),
    ),
    html_custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        jsonSchemaExamples: [
          {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
        ],
      }),
    ),
    custom_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "*Conditional:* You can only set custom_type if portfolio `resource_subtype` is `custom`. GID or globally-unique identifier of a portfolio's custom type. The type must be valid for portfolios, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PortfolioUpdateRequest' })

export type PortfolioUpdateRequest = Schema.Schema.Type<typeof PortfolioUpdateRequestSchema>

export const PortfolioResponseSchema = (() => {
  const M0 = PortfolioBaseSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    custom_field_settings: Schema.optionalKey(
      Schema.Array(CustomFieldSettingResponseSchema).annotate({
        description:
          'Array of custom field definitions that are enabled for the portfolio. These represent which custom fields are available to be used on items within the portfolio, but do not include any values.',
      }),
    ),
    current_status_update: Schema.optionalKey(
      (() => {
        const M0 = StatusUpdateCompactSchema
        const M1 = Schema.NullOr(Schema.Unknown).annotate({
          description: 'The latest `status_update` posted to this portfolio.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldCompactSchema).annotate({
        description:
          'Array of custom field values applied directly to the portfolio itself. These represent the values set on the portfolio, not the fields available for items in the portfolio.',
      }),
    ),
    members: Schema.optionalKey(Schema.Array(UserCompactSchema).annotate({ readOnly: true })),
    owner: Schema.optionalKey(UserCompactSchema),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Create-only*. The workspace or organization that the portfolio belongs to.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      }),
    ),
    privacy_setting: Schema.optionalKey(
      Schema.Literals(['public_to_domain', 'members_only']).annotate({
        description:
          'The privacy setting of the portfolio. *Note: Administrators in your organization may restrict the values of `privacy_setting`.*',
        jsonSchemaExamples: ['members_only'],
      }),
    ),
    project_templates: Schema.optionalKey(
      Schema.Array(ProjectTemplateCompactSchema).annotate({
        description: 'Array of project templates that are in the portfolio',
        readOnly: true,
      }),
    ),
    custom_type: Schema.optionalKey(Schema.NullOr(CustomTypeCompactSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PortfolioResponse' })

export type PortfolioResponse = Schema.Schema.Type<typeof PortfolioResponseSchema>

export const PortfolioItemCompactSchema = Schema.Union([
  ProjectCompactSchema,
  PortfolioCompactSchema,
]).annotate({ identifier: 'PortfolioItemCompact' })

export type PortfolioItemCompact = Schema.Schema.Type<typeof PortfolioItemCompactSchema>

export const PreviewSchema = Schema.Struct({
  fallback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Some fallback text to display if unable to display the full preview.',
      jsonSchemaExamples: [
        'Greg: Great! I like this idea.\\n\\nhttps//a_company.slack.com/archives/ABCDEFG/12345678',
      ],
    }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text to display in the footer.',
      jsonSchemaExamples: ['Mar 17, 2019 1:25 PM'],
    }),
  ),
  header: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text to display in the header.',
      jsonSchemaExamples: ['Asana for Slack'],
    }),
  ),
  header_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Where the header will link to.',
      jsonSchemaExamples: ['https://asana.comn/apps/slack'],
    }),
  ),
  html_text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'HTML formatted text for the body of the preview. See [rich text](/docs/rich-text#reading-rich-text).',
      jsonSchemaExamples: ['<body>Great! I like this idea.</body>'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text for the body of the preview.',
      jsonSchemaExamples: ['Great! I like this idea.'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text to display as the title.',
      jsonSchemaExamples: ['Greg'],
    }),
  ),
  title_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Where to title will link to.',
      jsonSchemaExamples: ['https://asana.slack.com/archives/ABCDEFG/12345678'],
    }),
  ),
})
  .annotate({
    description:
      'A collection of rich text that will be displayed as a preview to another app.\n\nThis is read-only except for a small group of whitelisted apps.',
    readOnly: true,
  })
  .annotate({ identifier: 'Preview' })

export type Preview = Schema.Schema.Type<typeof PreviewSchema>

export const ProjectStatusCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['project_status'],
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the project status update.',
      jsonSchemaExamples: ['Status Update - Jun 15'],
    }),
  ),
})
  .annotate({
    description:
      '*Deprecated: new integrations should prefer the `status_update` resource.*\nA *project status* is an update on the progress of a particular project, and is sent out to all project followers when created. These updates include both text describing the update and a color code intended to represent the overall state of the project: "green" for projects that are on track, "yellow" for projects at risk, and "red" for projects that are behind.',
  })
  .annotate({ identifier: 'ProjectStatusCompact' })

export type ProjectStatusCompact = Schema.Schema.Type<typeof ProjectStatusCompactSchema>

export const ProjectStatusBaseSchema = (() => {
  const M0 = ProjectStatusCompactSchema
  const M1 = Schema.Struct({
    text: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The text content of the status update.',
        jsonSchemaExamples: ['The project is moving forward according to plan...'],
      }),
    ),
    html_text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
        jsonSchemaExamples: [
          '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        ],
      }),
    ),
    color: Schema.optionalKey(
      Schema.Literals(['green', 'yellow', 'red', 'blue', 'complete']).annotate({
        description: 'The color associated with the status update.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectStatusBase' })

export type ProjectStatusBase = Schema.Schema.Type<typeof ProjectStatusBaseSchema>

export const ProjectStatusResponseSchema = (() => {
  const M0 = ProjectStatusBaseSchema
  const M1 = Schema.Struct({
    author: Schema.optionalKey(UserCompactSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the project status.*',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectStatusResponse' })

export type ProjectStatusResponse = Schema.Schema.Type<typeof ProjectStatusResponseSchema>

export const ProjectBaseSchema = (() => {
  const M0 = ProjectCompactSchema
  const M1 = Schema.Struct({
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if the project is archived, false if not. Archived projects do not show in the UI by default and may be treated differently for queries.',
        jsonSchemaExamples: [false],
      }),
    ),
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'dark-pink',
          'dark-green',
          'dark-blue',
          'dark-red',
          'dark-teal',
          'dark-brown',
          'dark-orange',
          'dark-purple',
          'dark-warm-gray',
          'light-pink',
          'light-green',
          'light-blue',
          'light-red',
          'light-teal',
          'light-brown',
          'light-orange',
          'light-purple',
          'light-warm-gray',
          'none',
        ]),
      ).annotate({ description: 'Color of the project.', jsonSchemaExamples: ['light-green'] }),
    ),
    icon: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'list',
          'board',
          'timeline',
          'calendar',
          'rocket',
          'people',
          'graph',
          'star',
          'bug',
          'light_bulb',
          'globe',
          'gear',
          'notebook',
          'computer',
          'check',
          'target',
          'html',
          'megaphone',
          'chat_bubbles',
          'briefcase',
          'page_layout',
          'mountain_flag',
          'puzzle',
          'presentation',
          'line_and_symbols',
          'speed_dial',
          'ribbon',
          'shoe',
          'shopping_basket',
          'map',
          'ticket',
          'coins',
        ]),
      ).annotate({ description: 'The icon for a project.', jsonSchemaExamples: ['chat_bubbles'] }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    current_status: Schema.optionalKey(
      (() => {
        const M0 = ProjectStatusResponseSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            '*Deprecated: new integrations should prefer the `current_status_update` resource.*',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    current_status_update: Schema.optionalKey(
      (() => {
        const M0 = StatusUpdateCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The latest `status_update` posted to this project.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    custom_field_settings: Schema.optionalKey(
      Schema.Array(CustomFieldSettingResponseSchema).annotate({
        description:
          'Array of custom field definitions that are enabled for the project. These represent which custom fields are available to be used on tasks within the project, but do not include any values.',
        readOnly: true,
      }),
    ),
    default_view: Schema.optionalKey(
      Schema.Literals(['list', 'board', 'calendar', 'timeline']).annotate({
        description: 'The default view (list, board, calendar, or timeline) of a project.',
        jsonSchemaExamples: ['calendar'],
      }),
    ),
    due_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: '*Deprecated: new integrations should prefer the `due_on` field.*',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    due_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which this project is due. This takes a date with format YYYY-MM-DD.',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    html_notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/inputoutput-options). The notes of the project with formatting as HTML. See [rich text](/docs/rich-text).',
        jsonSchemaExamples: ['<body>These are things we need to purchase.</body>'],
      }),
    ),
    members: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: 'Array of users who are members of this project.',
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time at which this project was last modified.\n*Note: This does not currently reflect any changes in associations such as tasks or comments that may have been added or removed from the project.*',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Free-form textual information associated with the project (ie., its description).',
        jsonSchemaExamples: ['These are things we need to purchase.'],
      }),
    ),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '*Deprecated:* new integrations use `privacy_setting` instead.',
        jsonSchemaExamples: [false],
        jsonSchemaDeprecated: true,
      }),
    ),
    privacy_setting: Schema.optionalKey(
      Schema.Literals(['public_to_workspace', 'private_to_team', 'private']).annotate({
        description:
          'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
        jsonSchemaExamples: ['public_to_workspace'],
      }),
    ),
    start_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which work for this project begins, or null if the project has no start date. This takes a date with `YYYY-MM-DD` format. *Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter. Additionally, `start_on` and `due_on` cannot be the same date.*',
        jsonSchemaExamples: ['2019-09-14'],
      }),
    ),
    default_access_level: Schema.optionalKey(
      Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
        description:
          'The default access for users or teams who join or are added as members to the project.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    minimum_access_level_for_customization: Schema.optionalKey(
      Schema.Literals(['admin', 'editor']).annotate({
        description:
          "The minimum access level needed for project members to modify this project's workflow and appearance.",
        jsonSchemaExamples: ['admin'],
      }),
    ),
    minimum_access_level_for_sharing: Schema.optionalKey(
      Schema.Literals(['admin', 'editor']).annotate({
        description:
          'The minimum access level needed for project members to share the project and manage project memberships.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectBase' })

export type ProjectBase = Schema.Schema.Type<typeof ProjectBaseSchema>

export const ProjectBriefCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['project_brief'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A *Project Brief* allows you to explain the what and why of the project to your team.',
  })
  .annotate({ identifier: 'ProjectBriefCompact' })

export type ProjectBriefCompact = Schema.Schema.Type<typeof ProjectBriefCompactSchema>

export const ProjectBriefBaseSchema = (() => {
  const M0 = ProjectBriefCompactSchema
  const M1 = Schema.Struct({
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title of the project brief.',
        jsonSchemaExamples: ['Stuff to buy — Project Brief'],
      }),
    ),
    html_text: Schema.optionalKey(
      Schema.String.annotate({
        description: 'HTML formatted text for the project brief. See [rich text](/docs/rich-text).',
        jsonSchemaExamples: ['<body>This is a <strong>project brief</strong>.</body>'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectBriefBase' })

export type ProjectBriefBase = Schema.Schema.Type<typeof ProjectBriefBaseSchema>

export const ProjectBriefRequestSchema = (() => {
  const M0 = ProjectBriefBaseSchema
  const M1 = Schema.Struct({
    text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The plain text of the project brief. When writing to a project brief, you can specify either `html_text` (preferred) or `text`, but not both.',
        jsonSchemaExamples: ['This is a project brief.'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectBriefRequest' })

export type ProjectBriefRequest = Schema.Schema.Type<typeof ProjectBriefRequestSchema>

export const ProjectBriefResponseSchema = (() => {
  const M0 = ProjectBriefBaseSchema
  const M1 = Schema.Struct({
    text: Schema.optionalKey(
      Schema.String.annotate({
        description: '[Opt In](/docs/inputoutput-options). The plain text of the project brief.',
        jsonSchemaExamples: ['This is a project brief.'],
      }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/11111111/22222222'],
        readOnly: true,
      }),
    ),
    project: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The project with which this project brief is associated.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectBriefResponse' })

export type ProjectBriefResponse = Schema.Schema.Type<typeof ProjectBriefResponseSchema>

export const ProjectDuplicateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the new project.',
    jsonSchemaExamples: ['New Project Name'],
  }),
  include: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /([allocations|forms|members|notes|permissions|task_assignee|task_attachments|task_dates|task_dependencies|task_followers|task_notes|task_projects|task_subtasks|task_tags|task_templates|task_type_default])(,\1)*/,
      ),
    ).annotate({
      description:
        'A comma-separated list of elements to include when duplicating a project.\nSome elements are automatically included and cannot be excluded,\nwhile others are **optional** and must be explicitly specified in this field.\n\n**Auto-included fields (non-configurable)**\n- Tasks\n- [Project Views](https://asana.com/features/project-management/project-views)\n(i.e., tabs in a project such as List, Board, Dashboard, etc.)\n- [Rules](https://help.asana.com/s/article/rules)\n\n*Note: The Owner of the Rules copied to the new project is the user who performs the API call.\nIf the duplication is performed using a [Service Account](/docs/authentication#/service-account),\nnote that Service Accounts cannot access the UI to modify or pause Rules.\nTo prevent unwanted automation behavior, consider pausing Rules in the source project before duplication —\ntheir active/paused state is preserved in the new project.*\n\n**Optional fields (configurable)**\n- allocations\n- forms\n- members\n- notes\n- permissions\n- task_assignee\n- task_attachments\n- task_dates\n- task_dependencies\n- task_followers\n- task_notes\n- task_projects\n- task_subtasks\n- task_tags\n- task_templates\n- task_type_default',
      jsonSchemaExamples: [
        [
          'allocations,forms,members,notes,permissions,task_assignee,task_attachments,task_dates,task_dependencies,task_followers,task_notes,task_projects,task_subtasks,task_tags,task_templates,task_type_default',
        ],
      ],
    }),
  ),
  schedule_dates: Schema.optionalKey(
    Schema.Struct({
      should_skip_weekends: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: '**Required**: Determines if the auto-shifted dates should skip weekends.',
          jsonSchemaExamples: [true],
        }),
      ),
      due_on: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Sets the last due date in the duplicated project to the given date. The rest of the due dates will be offset by the same amount as the due dates in the original project.',
          jsonSchemaExamples: ['2019-05-21'],
        }),
      ),
      start_on: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Sets the first start date in the duplicated project to the given date. The rest of the start dates will be offset by the same amount as the start dates in the original project.',
          jsonSchemaExamples: ['2019-05-21'],
        }),
      ),
    }).annotate({
      description:
        'A dictionary of options to auto-shift dates. `task_dates` must be included to use this option. Requires `should_skip_weekends` and either `start_on` or `due_on`, but not both.',
    }),
  ),
}).annotate({ identifier: 'ProjectDuplicateRequest' })

export type ProjectDuplicateRequest = Schema.Schema.Type<typeof ProjectDuplicateRequestSchema>

export const PortfolioDuplicateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the new portfolio.',
    jsonSchemaExamples: ['New Portfolio Name'],
  }),
  include: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A comma-separated list of elements to include when duplicating a portfolio.\n\n**Auto-included fields (non-configurable)**\n- Custom field settings\n- Views (tabs)\n\n**Optional fields (configurable)**\n- description\n- members\n- permissions\n- templates\n- rules\n- child_projects\n- child_portfolios',
      jsonSchemaExamples: [
        ['description,members,permissions,templates,rules,child_projects,child_portfolios'],
      ],
    }),
  ),
}).annotate({ identifier: 'PortfolioDuplicateRequest' })

export type PortfolioDuplicateRequest = Schema.Schema.Type<typeof PortfolioDuplicateRequestSchema>

export const CustomFieldMembershipBaseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipBase = Schema.Schema.Type<typeof CustomFieldMembershipBaseSchema>

export const CustomFieldMembershipResponseSchema = CustomFieldMembershipCompactSchema

export type CustomFieldMembershipResponse = Schema.Schema.Type<
  typeof CustomFieldMembershipResponseSchema
>

export const CustomTypeMembershipBaseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipBase = Schema.Schema.Type<typeof CustomTypeMembershipBaseSchema>

export const CustomTypeMembershipResponseSchema = CustomTypeMembershipCompactSchema

export type CustomTypeMembershipResponse = Schema.Schema.Type<
  typeof CustomTypeMembershipResponseSchema
>

export const TableMembershipResponseSchema = TableMembershipCompactSchema

export type TableMembershipResponse = Schema.Schema.Type<typeof TableMembershipResponseSchema>

export const RecordMembershipResponseSchema = RecordMembershipCompactSchema

export type RecordMembershipResponse = Schema.Schema.Type<typeof RecordMembershipResponseSchema>

export const ProjectMembershipBaseSchema = ProjectMembershipCompactSchema

export type ProjectMembershipBase = Schema.Schema.Type<typeof ProjectMembershipBaseSchema>

export const ProjectMembershipNormalResponseSchema = (() => {
  const M0 = ProjectMembershipCompactSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(UserCompactSchema),
    project: Schema.optionalKey(
      ProjectCompactSchema.annotate({
        description: '[Opt In](/docs/inputoutput-options). The project the user is a member of.',
      }),
    ),
    resource_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The base type of this resource.',
        jsonSchemaExamples: ['project_membership'],
      }),
    ),
    write_access: Schema.optionalKey(
      Schema.Literals(['full_write', 'comment_only']).annotate({
        description: 'Whether the member has full access or comment-only access to the project.',
        jsonSchemaExamples: ['full_write'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectMembershipNormalResponse' })

export type ProjectMembershipNormalResponse = Schema.Schema.Type<
  typeof ProjectMembershipNormalResponseSchema
>

export const ProjectPortfolioSettingCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['project_portfolio_setting'],
      readOnly: true,
    }),
  ),
  project: Schema.optionalKey(
    (() => {
      const M0 = ProjectCompactSchema
      const M1 = Schema.Struct({})
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ description: 'The project associated with this setting.' }),
  ),
  portfolio: Schema.optionalKey(
    (() => {
      const M0 = PortfolioCompactSchema
      const M1 = Schema.Struct({})
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ description: 'The portfolio associated with this setting.' }),
  ),
  is_access_control_inherited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, the portfolio members gain access to the project.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({
    description:
      'A project portfolio setting represents the relationship between a project and a portfolio, including configuration such as access control inheritance.',
  })
  .annotate({ identifier: 'ProjectPortfolioSettingCompact' })

export type ProjectPortfolioSettingCompact = Schema.Schema.Type<
  typeof ProjectPortfolioSettingCompactSchema
>

export const ProjectPortfolioSettingResponseSchema = (() => {
  const M0 = ProjectPortfolioSettingCompactSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this project portfolio setting was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectPortfolioSettingResponse' })

export type ProjectPortfolioSettingResponse = Schema.Schema.Type<
  typeof ProjectPortfolioSettingResponseSchema
>

export const ProjectPortfolioSettingUpdateRequestSchema = Schema.Struct({
  is_access_control_inherited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When true, the portfolio members gain access to the project.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'ProjectPortfolioSettingUpdateRequest' })

export type ProjectPortfolioSettingUpdateRequest = Schema.Schema.Type<
  typeof ProjectPortfolioSettingUpdateRequestSchema
>

export const ProjectRequestSchema = (() => {
  const M0 = ProjectBaseSchema
  const M1 = Schema.Struct({
    custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        jsonSchemaExamples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
      }),
    ),
    html_custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        jsonSchemaExamples: [
          {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
        ],
      }),
    ),
    followers: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        jsonSchemaExamples: ['12345,23456'],
      }),
    ),
    owner: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The current owner of the project, may be null.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    team: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '*Deprecated:* The team to share this project with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` to share a project with a team after creation.',
        jsonSchemaExamples: ['12345'],
        jsonSchemaDeprecated: true,
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The `gid` of a workspace.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    custom_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectRequest' })

export type ProjectRequest = Schema.Schema.Type<typeof ProjectRequestSchema>

export const ProjectUpdateRequestSchema = (() => {
  const M0 = ProjectBaseSchema
  const M1 = Schema.Struct({
    custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        jsonSchemaExamples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
      }),
    ),
    html_custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        jsonSchemaExamples: [
          {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
        ],
      }),
    ),
    followers: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '*Create-only*. Comma separated string of users. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        jsonSchemaExamples: ['12345,23456'],
      }),
    ),
    owner: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The current owner of the project, may be null.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    team: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '*Deprecated:* Updating the team a project is shared with is deprecated. Use `POST /memberships` with `{ parent: project, member: team }` instead to manage team sharing.',
        jsonSchemaExamples: ['12345'],
        jsonSchemaDeprecated: true,
      }),
    ),
    custom_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "*Conditional:* You can only set custom_type if project `resource_subtype` is `custom`. GID or globally-unique identifier of a project's custom type. The type must be valid for projects, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectUpdateRequest' })

export type ProjectUpdateRequest = Schema.Schema.Type<typeof ProjectUpdateRequestSchema>

export const ProjectResponseSchema = (() => {
  const M0 = ProjectBaseSchema
  const M1 = Schema.Struct({
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldCompactSchema).annotate({
        description:
          'Array of custom field values applied directly to the project itself. These represent the values set on the project, not the fields available for tasks in the project.',
        readOnly: true,
      }),
    ),
    completed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the project is currently marked complete, false if not.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The time at which this project was completed, or null if the project is not completed.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    completed_by: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Unknown).annotate({
          description:
            'The user that marked this project complete, or null if the project is not completed.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description:
          'Array of users following this project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project.',
        readOnly: true,
      }),
    ),
    owner: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({}))
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ description: 'The current owner of the project, may be null.' }),
    ),
    team: Schema.optionalKey(
      (() => {
        const M0 = TeamCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The team that this project is shared with.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/1/12345/project/123456789'],
        readOnly: true,
      }),
    ),
    project_brief: Schema.optionalKey(
      (() => {
        const M0 = ProjectBriefCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            '[Opt In](/docs/inputoutput-options). The project brief associated with this project.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    created_from_template: Schema.optionalKey(
      (() => {
        const M0 = ProjectTemplateCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            '[Opt In](/docs/inputoutput-options). The project template from which this project was created. If the project was not created from a template, this field will be null.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Create-only*. The workspace or organization this project is associated with. Once created, projects cannot be moved to a different workspace. This attribute can only be specified at creation time. If the workspace for your project is an organization, you must also supply a `team` in the request body.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    custom_type: Schema.optionalKey(Schema.NullOr(CustomTypeCompactSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectResponse' })

export type ProjectResponse = Schema.Schema.Type<typeof ProjectResponseSchema>

export const ProjectSectionInsertRequestSchema = Schema.Struct({
  section: Schema.String.annotate({
    description: 'The section to reorder.',
    jsonSchemaExamples: ['321654'],
  }),
  before_section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Insert the given section immediately before the section specified by this parameter.',
      jsonSchemaExamples: ['86420'],
    }),
  ),
  after_section: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Insert the given section immediately after the section specified by this parameter.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
}).annotate({ identifier: 'ProjectSectionInsertRequest' })

export type ProjectSectionInsertRequest = Schema.Schema.Type<
  typeof ProjectSectionInsertRequestSchema
>

export const ProjectStatusRequestSchema = (() => {
  const M0 = ProjectStatusBaseSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['color'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectStatusRequest' })

export type ProjectStatusRequest = Schema.Schema.Type<typeof ProjectStatusRequestSchema>

export const DateVariableCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
      jsonSchemaExamples: ['1'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the date variable.',
      jsonSchemaExamples: ['Start Date'],
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of what the date variable is used for when instantiating a project.',
      jsonSchemaExamples: ['Choose a start date for your project.'],
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'DateVariableCompact' })

export type DateVariableCompact = Schema.Schema.Type<typeof DateVariableCompactSchema>

export const TemplateRoleSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the template role.',
      jsonSchemaExamples: ['Designer'],
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'TemplateRole' })

export type TemplateRole = Schema.Schema.Type<typeof TemplateRoleSchema>

export const ProjectTemplateBaseSchema = (() => {
  const M0 = ProjectTemplateCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Free-form textual information associated with the project template',
        jsonSchemaExamples: ['These are things we need to pack for a trip.'],
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the project template with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).',
        jsonSchemaExamples: ['<body>These are things we need to pack for a trip.</body>'],
      }),
    ),
    public: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the project template is public to its team.',
        jsonSchemaExamples: [false],
      }),
    ),
    owner: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({}))
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ description: 'The current owner of the project template, may be null.' }),
    ),
    team: Schema.optionalKey(TeamCompactSchema),
    requested_dates: Schema.optionalKey(
      Schema.Array(DateVariableCompactSchema).annotate({
        description:
          'Array of date variables in this project template. Calendar dates must be provided for these variables when instantiating a project.',
        readOnly: true,
      }),
    ),
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'dark-pink',
          'dark-green',
          'dark-blue',
          'dark-red',
          'dark-teal',
          'dark-brown',
          'dark-orange',
          'dark-purple',
          'dark-warm-gray',
          'light-pink',
          'light-green',
          'light-blue',
          'light-red',
          'light-teal',
          'light-brown',
          'light-orange',
          'light-purple',
          'light-warm-gray',
        ]),
      ).annotate({
        description: 'Color of the project template.',
        jsonSchemaExamples: ['light-green'],
      }),
    ),
    requested_roles: Schema.optionalKey(
      Schema.Array(TemplateRoleSchema).annotate({
        description:
          'Array of template roles in this project template. User Ids can be provided for these variables when instantiating a project to assign template tasks to the user.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ProjectTemplateBase' })

export type ProjectTemplateBase = Schema.Schema.Type<typeof ProjectTemplateBaseSchema>

export const ProjectTemplateResponseSchema = ProjectTemplateBaseSchema

export type ProjectTemplateResponse = Schema.Schema.Type<typeof ProjectTemplateResponseSchema>

export const DateVariableRequestSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Globally unique identifier of the date field in the project template. A value of `1` refers to the project start date, while `2` refers to the project due date.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date with which the date variable should be replaced when instantiating a project. This takes a date with `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2022-01-01'],
    }),
  ),
}).annotate({ identifier: 'DateVariableRequest' })

export type DateVariableRequest = Schema.Schema.Type<typeof DateVariableRequestSchema>

export const RequestedRoleRequestSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the template role in the project template.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user that should be assigned to the template role. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['123'],
    }),
  ),
}).annotate({ identifier: 'RequestedRoleRequest' })

export type RequestedRoleRequest = Schema.Schema.Type<typeof RequestedRoleRequestSchema>

export const ProjectTemplateInstantiateProjectRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the new project.',
    jsonSchemaExamples: ['New Project Name'],
  }),
  team: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. Sets the team of the new project. If the project template exists in an _organization_, you may specify a value for `team`. If no value is provided then it defaults to the same team as the project template.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Deprecated:* new integrations use `privacy_setting` instead.',
      jsonSchemaExamples: [true],
      jsonSchemaDeprecated: true,
    }),
  ),
  privacy_setting: Schema.optionalKey(
    Schema.Literals(['public_to_workspace', 'private_to_team', 'private']).annotate({
      description:
        'The privacy setting of the project. *Note: Administrators in your organization may restrict the values of `privacy_setting`.* The value `private_to_team` is deprecated. Use `POST /memberships` to share a project with a team after creation.',
      jsonSchemaExamples: ['public_to_workspace'],
    }),
  ),
  is_strict: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '*Optional*. If set to `true`, the endpoint returns an "Unprocessable Entity" error if you fail to provide a calendar date value for any date variable. If set to `false`, a default date is used for each unfulfilled date variable (e.g., the current date is used as the Start Date of a project).',
      jsonSchemaExamples: [true],
    }),
  ),
  requested_dates: Schema.optionalKey(
    Schema.Array(DateVariableRequestSchema).annotate({
      description:
        '*Conditional*. Array of mappings of date variables to calendar dates. This property is required in the instantiation request if the project template includes dates (e.g., a start date on a task).',
    }),
  ),
  requested_roles: Schema.optionalKey(
    Schema.Array(RequestedRoleRequestSchema).annotate({
      description: 'Array of mappings of template roles to users.',
    }),
  ),
}).annotate({ identifier: 'ProjectTemplateInstantiateProjectRequest' })

export type ProjectTemplateInstantiateProjectRequest = Schema.Schema.Type<
  typeof ProjectTemplateInstantiateProjectRequestSchema
>

export const ProjectSaveAsTemplateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the new project template.',
    jsonSchemaExamples: ['New Project Template'],
  }),
  team: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sets the team of the new project template. If the project exists in an organization, specify team and not workspace.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  workspace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sets the workspace of the new project template. Only specify workspace if the project exists in a workspace.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  public: Schema.Boolean.annotate({
    description: 'Sets the project template to public to its team.',
    jsonSchemaExamples: [true],
  }),
}).annotate({ identifier: 'ProjectSaveAsTemplateRequest' })

export type ProjectSaveAsTemplateRequest = Schema.Schema.Type<
  typeof ProjectSaveAsTemplateRequestSchema
>

export const RuleTriggerRequestSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'The ID of the resource. For the duration of the beta, this resource is always a task, and this task must exist in the project in which the rule is created.',
    jsonSchemaExamples: ['12345'],
  }),
  action_data: Schema.Unknown.annotate({
    description:
      'The dynamic keys and values of the request. These fields are intended to be used in the action for the rule associated with this trigger.',
    jsonSchemaExamples: [{ jira_ticket_name: 'Test', jira_ticket_id: '123' }],
  }),
}).annotate({ identifier: 'RuleTriggerRequest' })

export type RuleTriggerRequest = Schema.Schema.Type<typeof RuleTriggerRequestSchema>

export const RuleTriggerResponseSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message providing more detail about the result',
      jsonSchemaExamples: ['Successfully saved the payload and ran the rule'],
    }),
  ),
}).annotate({ identifier: 'RuleTriggerResponse' })

export type RuleTriggerResponse = Schema.Schema.Type<typeof RuleTriggerResponseSchema>

export const RemoveCustomFieldSettingRequestSchema = Schema.Struct({
  custom_field: Schema.String.annotate({
    description: 'The custom field to remove from this portfolio.',
    jsonSchemaExamples: ['14916'],
  }),
}).annotate({ identifier: 'RemoveCustomFieldSettingRequest' })

export type RemoveCustomFieldSettingRequest = Schema.Schema.Type<
  typeof RemoveCustomFieldSettingRequestSchema
>

export const RemoveFollowersRequestSchema = Schema.Struct({
  followers: Schema.String.annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: ['521621,621373'],
  }),
}).annotate({ identifier: 'RemoveFollowersRequest' })

export type RemoveFollowersRequest = Schema.Schema.Type<typeof RemoveFollowersRequestSchema>

export const RemoveMembersRequestSchema = Schema.Struct({
  members: Schema.String.annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: ['521621,621373'],
  }),
}).annotate({ identifier: 'RemoveMembersRequest' })

export type RemoveMembersRequest = Schema.Schema.Type<typeof RemoveMembersRequestSchema>

export const ResourceExportFiltersSchema = Schema.Struct({
  'assigned_by.any': Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
      description:
        'Filter by the users who assigned the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
    }),
  ),
  'assignee.any': Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
      description:
        'Filter by the users who are assigned to the resource. This array accepts a list of user GIDs. This is only applicable to tasks.',
    }),
  ),
  'commented_on_by.any': Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
      description:
        'Filter by the users who commented on the resource. This array accepts a list of user GIDs.',
    }),
  ),
  'created_at.after': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter results to resources created after a specified date and time.',
      jsonSchemaExamples: ['2023-01-01T00:00:00Z'],
    }),
  ),
  'created_at.before': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter results to resources created before a specified date and time.',
      jsonSchemaExamples: ['2023-01-01T00:00:00Z'],
    }),
  ),
  'created_by.any': Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
      description:
        'Filter by the users who created the resource. This array accepts a list of user GIDs.',
    }),
  ),
  'followers.any': Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
      description:
        'Filter by the users who are following the resource. This array accepts a list of user GIDs.',
    }),
  ),
  'liked_by.any': Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
      description:
        'Filter by the users who liked the resource. This array accepts a list of user GIDs.',
    }),
  ),
  'modified_at.after': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter results to resources modified after a specified date and time.',
      jsonSchemaExamples: ['2023-01-01T00:00:00Z'],
    }),
  ),
  'modified_at.before': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Filter results to resources modified before a specified date and time.',
      jsonSchemaExamples: ['2023-01-01T00:00:00Z'],
    }),
  ),
})
  .annotate({
    description:
      'Filters to apply to a resource that will be exported. These filters can be used to narrow down the resources that are included in the export.',
  })
  .annotate({ identifier: 'ResourceExportFilters' })

export type ResourceExportFilters = Schema.Schema.Type<typeof ResourceExportFiltersSchema>

export const ResourceExportRequestParameterSchema = Schema.Struct({
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the resource to be exported. This can be a task, team, or message.',
      jsonSchemaExamples: ['task'],
    }),
  ),
  filters: Schema.optionalKey(ResourceExportFiltersSchema),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['gid'] })).annotate({
      description:
        'An array of fields to include for the resource type. If not provided, all non-optional fields for the resource type will be included. This conforms to the fields optional parameter available for all Asana endpoints which is documented [here](https://developers.asana.com/docs/inputoutput-options)',
    }),
  ),
}).annotate({ identifier: 'ResourceExportRequestParameter' })

export type ResourceExportRequestParameter = Schema.Schema.Type<
  typeof ResourceExportRequestParameterSchema
>

export const ResourceExportRequestSchema = Schema.Struct({
  workspace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gid of a workspace.', jsonSchemaExamples: ['12345'] }),
  ),
  export_request_parameters: Schema.optionalKey(
    Schema.Array(ResourceExportRequestParameterSchema).annotate({
      description:
        'An object containing the parameters for the export request. The keys of this object are the GIDs of the resources to be exported. The values are objects with additional parameters for each resource.',
    }),
  ),
})
  .annotate({
    description:
      'A *resource_export* request starts a job to bulk export objects for one or more resources.',
  })
  .annotate({ identifier: 'ResourceExportRequest' })

export type ResourceExportRequest = Schema.Schema.Type<typeof ResourceExportRequestSchema>

export const ResourceExportResponseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['job'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A *resource_export* object represents a request to bulk export objects for one or more resources.',
      jsonSchemaExamples: ['export_request'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['not_started', 'in_progress', 'succeeded', 'failed']).annotate({
      description: 'The current status of this job.',
      jsonSchemaExamples: ['succeeded'],
      readOnly: true,
    }),
  ),
  new_resource_export: Schema.optionalKey(ResourceExportCompactSchema),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'ResourceExportResponse' })

export type ResourceExportResponse = Schema.Schema.Type<typeof ResourceExportResponseSchema>

export const GraphExportRequestSchema = Schema.Struct({
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique ID of the parent object: goal, project, portfolio, or team.',
      jsonSchemaExamples: ['181636'],
    }),
  ),
})
  .annotate({
    description:
      'A *graph_export* request starts a job to export data starting from a parent object.',
  })
  .annotate({ identifier: 'GraphExportRequest' })

export type GraphExportRequest = Schema.Schema.Type<typeof GraphExportRequestSchema>

export const GraphExportResponseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['job'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A *graph_export* object represents a request to export the data starting from a parent object',
      jsonSchemaExamples: ['graph_export_request'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['not_started', 'in_progress', 'succeeded', 'failed']).annotate({
      description: 'The current status of this job.',
      jsonSchemaExamples: ['succeeded'],
      readOnly: true,
    }),
  ),
  new_graph_export: Schema.optionalKey(GraphExportCompactSchema),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'GraphExportResponse' })

export type GraphExportResponse = Schema.Schema.Type<typeof GraphExportResponseSchema>

export const RateCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['rate'],
      readOnly: true,
    }),
  ),
  parent: Schema.optionalKey(ProjectCompactSchema),
  resource: Schema.optionalKey(UserCompactSchema),
  rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The monetary value of the rate.',
      jsonSchemaExamples: [100],
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency code of the rate, set at the domain level.',
      jsonSchemaExamples: ['USD'],
      readOnly: true,
    }),
  ),
  created_by: Schema.optionalKey(UserCompactSchema.annotate({ readOnly: true })),
})
  .annotate({
    description:
      'A *rate* is a monetary value assigned to a resource - `user` or `placeholder` - for a given `parent` object.',
  })
  .annotate({ identifier: 'RateCompact' })

export type RateCompact = Schema.Schema.Type<typeof RateCompactSchema>

export const RateBaseSchema = RateCompactSchema

export type RateBase = Schema.Schema.Type<typeof RateBaseSchema>

export const RateRequestSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  parent: Schema.String.annotate({
    description: 'Globally unique ID of the parent object: project.',
    jsonSchemaExamples: ['12345'],
  }),
  resource: Schema.String.annotate({
    description: 'Globally unique ID of the resource object: user or placeholder.',
    jsonSchemaExamples: ['12345'],
  }),
  rate: Schema.Number.annotate({
    description: 'The monetary value of the rate.',
    jsonSchemaExamples: [100],
  }),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'RateRequest' })

export type RateRequest = Schema.Schema.Type<typeof RateRequestSchema>

export const RateUpdateRequestSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task'],
      readOnly: true,
    }),
  ),
  rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The monetary value of the rate.',
      jsonSchemaExamples: [100],
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'RateUpdateRequest' })

export type RateUpdateRequest = Schema.Schema.Type<typeof RateUpdateRequestSchema>

export const RateResponseSchema = (() => {
  const M0 = RateCompactSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RateResponse' })

export type RateResponse = Schema.Schema.Type<typeof RateResponseSchema>

export const PlaceholderCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['user'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The placeholder's name.",
      jsonSchemaExamples: ['Greg-Placeholder Sanchez'],
    }),
  ),
})
  .annotate({
    description:
      'A *placeholder* object represents a placeholder in Asana that can be used to represent a placeholder user.',
  })
  .annotate({ identifier: 'PlaceholderCompact' })

export type PlaceholderCompact = Schema.Schema.Type<typeof PlaceholderCompactSchema>

export const PlaceholderRateCompactSchema = (() => {
  const M0 = RateCompactSchema
  const M1 = Schema.Struct({ resource: Schema.optionalKey(PlaceholderCompactSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PlaceholderRateCompact' })

export type PlaceholderRateCompact = Schema.Schema.Type<typeof PlaceholderRateCompactSchema>

export const RateOrPlaceholderCompactSchema = Schema.Union([
  RateCompactSchema,
  PlaceholderRateCompactSchema,
]).annotate({ identifier: 'RateOrPlaceholderCompact' })

export type RateOrPlaceholderCompact = Schema.Schema.Type<typeof RateOrPlaceholderCompactSchema>

export const SectionBaseSchema = SectionCompactSchema

export type SectionBase = Schema.Schema.Type<typeof SectionBaseSchema>

export const SectionRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The text to be displayed as the section name. This cannot be an empty string.',
    jsonSchemaExamples: ['Next Actions'],
  }),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing section within this project before which the added section should be inserted. Cannot be provided together with insert_after.',
      jsonSchemaExamples: ['86420'],
    }),
  ),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing section within this project after which the added section should be inserted. Cannot be provided together with insert_before.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
}).annotate({ identifier: 'SectionRequest' })

export type SectionRequest = Schema.Schema.Type<typeof SectionRequestSchema>

export const SectionResponseSchema = (() => {
  const M0 = SectionCompactSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    project: Schema.optionalKey(ProjectCompactSchema),
    projects: Schema.optionalKey(
      Schema.Array(ProjectCompactSchema).annotate({
        description: '*Deprecated - please use project instead*',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SectionResponse' })

export type SectionResponse = Schema.Schema.Type<typeof SectionResponseSchema>

export const SectionTaskInsertRequestSchema = Schema.Struct({
  task: Schema.String.annotate({
    description: 'The task to add to this section.',
    jsonSchemaExamples: ['123456'],
  }),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing task within this section before which the added task should be inserted. Cannot be provided together with insert_after.',
      jsonSchemaExamples: ['86420'],
    }),
  ),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An existing task within this section after which the added task should be inserted. Cannot be provided together with insert_before.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
}).annotate({ identifier: 'SectionTaskInsertRequest' })

export type SectionTaskInsertRequest = Schema.Schema.Type<typeof SectionTaskInsertRequestSchema>

export const StatusUpdateBaseSchema = (() => {
  const M0 = StatusUpdateCompactSchema
  const M1 = Schema.Struct({
    text: Schema.String.annotate({
      description: 'The text content of the status update.',
      jsonSchemaExamples: ['The project is moving forward according to plan...'],
    }),
    html_text: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/inputoutput-options). The text content of the status update with formatting as HTML. See [rich text](/docs/rich-text).',
        jsonSchemaExamples: [
          '<body>The project <strong>is</strong> moving forward according to plan...</body>',
        ],
      }),
    ),
    status_type: Schema.Literals([
      'on_track',
      'at_risk',
      'off_track',
      'on_hold',
      'complete',
      'achieved',
      'partial',
      'missed',
      'dropped',
    ]).annotate({
      description:
        'The type associated with the status update. This represents the current state of the object this object is on.\n\nThe valid values for `status_type` depend on the parent of the status update:\n- Projects: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Portfolios: `on_track`, `at_risk`, `off_track`, `on_hold`, `complete`, `dropped`.\n- Goals: `on_track`, `at_risk`, `off_track`, `achieved`, `partial`, `missed`, `dropped`.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'StatusUpdateBase' })

export type StatusUpdateBase = Schema.Schema.Type<typeof StatusUpdateBaseSchema>

export const StatusUpdateRequestSchema = (() => {
  const M0 = StatusUpdateBaseSchema
  const M1 = Schema.Struct({
    parent: Schema.String.annotate({
      description:
        'The id of parent to send this status update to. This can be a project, goal or portfolio.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'StatusUpdateRequest' })

export type StatusUpdateRequest = Schema.Schema.Type<typeof StatusUpdateRequestSchema>

export const ReactionSummaryItemCompactSchema = Schema.Struct({
  emoji_base: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The emoji base character used in the reaction.',
      jsonSchemaExamples: ['👎'],
    }),
  ),
  variant: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full emoji string used in the reaction.',
      jsonSchemaExamples: ['👎🏼'],
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of reactions with the emoji variant on the object.',
      jsonSchemaExamples: [1],
    }),
  ),
  reacted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the current user has reacted with the emoji variant on the object.',
      jsonSchemaExamples: [false],
    }),
  ),
})
  .annotate({ description: 'A summary of an emoji reaction on an object.' })
  .annotate({ identifier: 'ReactionSummaryItemCompact' })

export type ReactionSummaryItemCompact = Schema.Schema.Type<typeof ReactionSummaryItemCompactSchema>

export const StatusUpdateResponseSchema = (() => {
  const M0 = StatusUpdateBaseSchema
  const M1 = Schema.Struct({
    author: Schema.optionalKey(UserCompactSchema),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    hearted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Deprecated - please use liked instead* True if the status is hearted by the authorized user, false if not.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    hearts: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description:
          '*Deprecated - please use likes instead* Array of likes for users who have hearted this status.',
        readOnly: true,
      }),
    ),
    liked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the status is liked by the authorized user, false if not.',
        jsonSchemaExamples: [true],
      }),
    ),
    likes: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description: 'Array of likes for users who have liked this status.',
        readOnly: true,
      }),
    ),
    reaction_summary: Schema.optionalKey(
      Schema.Array(ReactionSummaryItemCompactSchema).annotate({
        description: 'Summary of emoji reactions on this status.',
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time at which this project status was last modified.\n*Note: This does not currently reflect any changes in associations such as comments that may have been added or removed from the status.*',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    num_hearts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          '*Deprecated - please use likes instead* The number of users who have hearted this status.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    num_likes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of users who have liked this status.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    parent: Schema.optionalKey(
      (() => {
        const M0 = ProjectCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            'The parent of the status update. This can be a project, goal or portfolio, and indicates that this status was sent on that object.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'StatusUpdateResponse' })

export type StatusUpdateResponse = Schema.Schema.Type<typeof StatusUpdateResponseSchema>

export const StoryBaseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['story'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which this resource was created.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subtype of this resource. Different subtypes retain many of the same fields and behavior, but may render differently in Asana or represent resources with different semantic meaning.',
      jsonSchemaExamples: ['comment_added'],
      readOnly: true,
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The plain text of the comment to add. Cannot be used with html_text.',
      jsonSchemaExamples: ['This is a comment.'],
    }),
  ),
  html_text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Opt In](/docs/inputoutput-options). HTML formatted text for a comment. This will not include the name of the creator. See [rich text](/docs/rich-text).',
      jsonSchemaExamples: ['<body>This is a comment.</body>'],
    }),
  ),
  is_pinned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Conditional*. Whether the story should be pinned on the resource.',
      jsonSchemaExamples: [false],
    }),
  ),
  sticker_name: Schema.optionalKey(
    Schema.Literals([
      'green_checkmark',
      'people_dancing',
      'dancing_unicorn',
      'heart',
      'party_popper',
      'people_waving_flags',
      'splashing_narwhal',
      'trophy',
      'yeti_riding_unicorn',
      'celebrating_people',
      'determined_climbers',
      'phoenix_spreading_love',
    ]).annotate({
      description: 'The name of the sticker in this story. `null` if there is no sticker.',
      jsonSchemaExamples: ['dancing_unicorn'],
    }),
  ),
})
  .annotate({
    description: 'A story represents an activity associated with an object in the Asana system.',
  })
  .annotate({ identifier: 'StoryBase' })

export type StoryBase = Schema.Schema.Type<typeof StoryBaseSchema>

export const StoryRequestSchema = StoryBaseSchema

export type StoryRequest = Schema.Schema.Type<typeof StoryRequestSchema>

export const TaskStoryCreateRequestSchema = (() => {
  const M0 = StoryBaseSchema
  const M1 = Schema.Struct({
    parent_comment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The GID of the top-level comment envelope to reply to, exposed as `comment_gid` on story reads. This is not the story `gid`. Retrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid`. The parent must belong to the task in the request URL and must not itself be a reply. Works with either `text` or `html_text`. Omit this input to create a top-level comment.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TaskStoryCreateRequest' })

export type TaskStoryCreateRequest = Schema.Schema.Type<typeof TaskStoryCreateRequestSchema>

export const StoryResponseDatesSchema = Schema.Struct({
  start_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The day on which work for this goal begins, or null if the goal has no start date. This takes a date with `YYYY-MM-DD` format, and cannot be set unless there is an accompanying due date.',
      jsonSchemaExamples: ['2019-09-14'],
    }),
  ),
  due_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
      jsonSchemaExamples: ['2019-09-15T02:06:58.158Z'],
    }),
  ),
  due_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The localized day on which this goal is due. This takes a date with format `YYYY-MM-DD`.',
      jsonSchemaExamples: ['2019-09-15'],
    }),
  ),
})
  .annotate({ description: '*Conditional*', readOnly: true })
  .annotate({ identifier: 'StoryResponseDates' })

export type StoryResponseDates = Schema.Schema.Type<typeof StoryResponseDatesSchema>

export const TagCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['tag'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the tag. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
      jsonSchemaExamples: ['Stuff to buy'],
    }),
  ),
})
  .annotate({
    description:
      'A *tag* is a label that can be attached to any task in Asana. It exists in a single workspace or organization.',
  })
  .annotate({ identifier: 'TagCompact' })

export type TagCompact = Schema.Schema.Type<typeof TagCompactSchema>

export const StoryResponseSchema = (() => {
  const M0 = StoryBaseSchema
  const M1 = Schema.Struct({
    comment_gid: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "*Conditional*. The GID of this comment's envelope, distinct from the story `gid`. Request with `opt_fields=comment_gid` on story reads. For a top-level task comment, pass this value as `parent_comment` when creating a threaded reply. Null for a legacy comment without an envelope; absent on non-comment stories.",
        jsonSchemaExamples: ['12345'],
        readOnly: true,
      }),
    ),
    anchor_gid: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "*Conditional*. The GID of the object this comment is anchored to. For a top-level task comment this is the task GID; for a threaded reply this is the parent comment's envelope GID (`comment_gid`). Also present on sticker stories. Request with `opt_fields=anchor_gid` on story reads.",
        jsonSchemaExamples: ['12345'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    type: Schema.optionalKey(
      Schema.Literals(['comment', 'system']).annotate({
        jsonSchemaExamples: ['comment'],
        readOnly: true,
      }),
    ),
    is_editable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '*Conditional*. Whether the text of the story can be edited after creation.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    is_edited: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '*Conditional*. Whether the text of the story has been edited after creation.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    hearted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Deprecated - please use likes instead*\n*Conditional*. True if the story is hearted by the authorized user, false if not.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    hearts: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description:
          '*Deprecated - please use likes instead*\n\n*Conditional*. Array of likes for users who have hearted this story.',
        readOnly: true,
      }),
    ),
    num_hearts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          '*Deprecated - please use likes instead*\n\n*Conditional*. The number of users who have hearted this story.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    liked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Conditional*. True if the story is liked by the authorized user, false if not.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    likes: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description: '*Conditional*. Array of likes for users who have liked this story.',
        readOnly: true,
      }),
    ),
    num_likes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '*Conditional*. The number of users who have liked this story.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    reaction_summary: Schema.optionalKey(
      Schema.Array(ReactionSummaryItemCompactSchema).annotate({
        description: 'Summary of emoji reactions on this story.',
        readOnly: true,
      }),
    ),
    previews: Schema.optionalKey(
      Schema.Array(PreviewSchema).annotate({
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>attachments:read</code></p>\n\n*Conditional*. A collection of previews to be displayed in the story.\n\n*Note: This property only exists for comment stories.*',
        readOnly: true,
      }),
    ),
    old_name: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional* The previous name of the task before a name change.',
        jsonSchemaExamples: ['This was the old name'],
      }),
    ),
    new_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: '*Conditional* The updated name of the task after a name change.',
        jsonSchemaExamples: ['This is the new name'],
        readOnly: true,
      }),
    ),
    old_dates: Schema.optionalKey(StoryResponseDatesSchema),
    new_dates: Schema.optionalKey(StoryResponseDatesSchema),
    old_resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*',
        jsonSchemaExamples: ['default_task'],
        readOnly: true,
      }),
    ),
    new_resource_subtype: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*',
        jsonSchemaExamples: ['milestone'],
        readOnly: true,
      }),
    ),
    story: Schema.optionalKey(
      StoryCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    assignee: Schema.optionalKey(
      UserCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    follower: Schema.optionalKey(
      UserCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    old_section: Schema.optionalKey(
      SectionCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    new_section: Schema.optionalKey(
      SectionCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    task: Schema.optionalKey(
      TaskCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    project: Schema.optionalKey(
      ProjectCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    tag: Schema.optionalKey(
      TagCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    custom_field: Schema.optionalKey(
      CustomFieldCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    old_text_value: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional* The previous value of a text-type field before it was updated.',
        jsonSchemaExamples: ['This was the old text'],
        readOnly: true,
      }),
    ),
    new_text_value: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional* The new value of a text-type field after it was updated.',
        jsonSchemaExamples: ['This is the new text'],
        readOnly: true,
      }),
    ),
    old_number_value: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          '*Conditional* The previous value of a number-type custom field before the update.',
        jsonSchemaExamples: [1],
        readOnly: true,
      }),
    ),
    new_number_value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '*Conditional* The new value of a number-type custom field after the update.',
        jsonSchemaExamples: [2],
        readOnly: true,
      }),
    ),
    old_enum_value: Schema.optionalKey(
      EnumOptionSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    new_enum_value: Schema.optionalKey(
      EnumOptionSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    old_date_value: Schema.optionalKey(
      (() => {
        const M0 = StoryResponseDatesSchema
        const M1 = Schema.Unknown.annotate({
          description: '*Conditional*. The old value of a date custom field story.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ readOnly: true }),
    ),
    new_date_value: Schema.optionalKey(
      (() => {
        const M0 = StoryResponseDatesSchema
        const M1 = Schema.Unknown.annotate({
          description: '*Conditional* The new value of a date custom field story.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ readOnly: true }),
    ),
    old_people_value: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: '*Conditional*. The old value of a people custom field story.',
        readOnly: true,
      }),
    ),
    new_people_value: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: '*Conditional*. The new value of a people custom field story.',
        readOnly: true,
      }),
    ),
    old_multi_enum_values: Schema.optionalKey(
      Schema.Array(EnumOptionSchema).annotate({
        description: '*Conditional*. The old value of a multi-enum custom field story.',
        readOnly: true,
      }),
    ),
    new_multi_enum_values: Schema.optionalKey(
      Schema.Array(EnumOptionSchema).annotate({
        description: '*Conditional*. The new value of a multi-enum custom field story.',
        readOnly: true,
      }),
    ),
    new_approval_status: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*. The new value of approval status.',
        jsonSchemaExamples: ['approved'],
        readOnly: true,
      }),
    ),
    old_approval_status: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Conditional*. The old value of approval status.',
        jsonSchemaExamples: ['pending'],
        readOnly: true,
      }),
    ),
    duplicate_of: Schema.optionalKey(
      TaskCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    duplicated_from: Schema.optionalKey(
      TaskCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    dependency: Schema.optionalKey(
      TaskCompactSchema.annotate({ description: '*Conditional*', readOnly: true }),
    ),
    source: Schema.optionalKey(
      Schema.Literals(['web', 'email', 'mobile', 'api', 'unknown']).annotate({
        description: 'The component of the Asana product the user used to trigger the story.',
        jsonSchemaExamples: ['web'],
        readOnly: true,
      }),
    ),
    target: Schema.optionalKey(
      (() => {
        const M0 = TaskCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The object this story is associated with. Currently may only be a task.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'StoryResponse' })

export type StoryResponse = Schema.Schema.Type<typeof StoryResponseSchema>

export const RecordItemBaseSchema = RecordItemCompactSchema

export type RecordItemBase = Schema.Schema.Type<typeof RecordItemBaseSchema>

export const RecordItemRequestSchema = (() => {
  const M0 = RecordItemCompactSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      table: Schema.String.annotate({
        description: 'The table in which this record will be created.',
        jsonSchemaExamples: ['1337'],
      }),
      custom_fields: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({
            description:
              '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
          }),
        ).annotate({
          description:
            "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
          jsonSchemaExamples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
        }),
      ),
      unique_fingerprint: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An optional client-provided identifier used to deduplicate record creation within a table. If a record already exists in the table with the same `unique_fingerprint`, the request fails with a `409 Conflict` error rather than creating a duplicate.',
          jsonSchemaExamples: ['sfdc-opportunity-0061'],
        }),
      ),
      default_access_level: Schema.optionalKey(
        Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
          description:
            "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
          jsonSchemaExamples: ['viewer'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['name'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RecordItemRequest' })

export type RecordItemRequest = Schema.Schema.Type<typeof RecordItemRequestSchema>

export const RecordItemUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the record.',
      jsonSchemaExamples: ['Q3 renewal'],
    }),
  ),
  default_access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
      description:
        "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
      jsonSchemaExamples: ['viewer'],
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
      }),
    ).annotate({
      description:
        "An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values. Only fields already associated with the record's table (i.e. already present in the table's custom field settings) can be written this way; unlike tasks and projects, records do not support force-writing a value for a custom field that is not yet on the table.",
    }),
  ),
}).annotate({ identifier: 'RecordItemUpdateRequest' })

export type RecordItemUpdateRequest = Schema.Schema.Type<typeof RecordItemUpdateRequestSchema>

export const RecordItemResponseSchema = (() => {
  const M0 = RecordItemCompactSchema
  const M1 = Schema.Struct({
    table: Schema.optionalKey(
      (() => {
        const M0 = TableCompactSchema
        const M1 = Schema.NullOr(Schema.Unknown).annotate({
          description:
            "The table that this record belongs to. Omitted if you don't have access to the table, or null if the record has no associated table.",
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The workspace this record belongs to.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldResponseSchema).annotate({
        description: 'Array of custom field values applied to the record.',
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this record was last modified.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    deleted_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The time at which this resource was deleted, or null if it has not been deleted.',
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(UserCompactSchema),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123'],
        readOnly: true,
      }),
    ),
    comment_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of comments on the record.',
        jsonSchemaExamples: [3],
        readOnly: true,
      }),
    ),
    is_in_archived_table: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "True if the record's table is archived, false if not.",
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    default_access_level: Schema.optionalKey(
      Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
        description:
          "The default access level for users who join or are added as members of the record. This isn't applied when the record is private.",
        jsonSchemaExamples: ['viewer'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RecordItemResponse' })

export type RecordItemResponse = Schema.Schema.Type<typeof RecordItemResponseSchema>

export const TableBaseSchema = TableCompactSchema

export type TableBase = Schema.Schema.Type<typeof TableBaseSchema>

export const TableRequestSchema = (() => {
  const M0 = TableCompactSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      workspace: Schema.String.annotate({
        description:
          '*Create-only*. The workspace or organization in which this table will be created. Once created, tables cannot be moved to a different workspace.',
        jsonSchemaExamples: ['1331'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['name'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TableRequest' })

export type TableRequest = Schema.Schema.Type<typeof TableRequestSchema>

export const TableUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the table.',
      jsonSchemaExamples: ['Vendor contracts'],
    }),
  ),
  default_access_level: Schema.optionalKey(
    Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
      description:
        'The default access level for users who join or are added as members of the table.',
      jsonSchemaExamples: ['viewer'],
    }),
  ),
}).annotate({ identifier: 'TableUpdateRequest' })

export type TableUpdateRequest = Schema.Schema.Type<typeof TableUpdateRequestSchema>

export const CustomFieldTableSettingCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['custom_field_setting'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A *custom field table setting* represents the many-to-many join of a custom field and a table, storing information relevant to that particular pairing.',
  })
  .annotate({ identifier: 'CustomFieldTableSettingCompact' })

export type CustomFieldTableSettingCompact = Schema.Schema.Type<
  typeof CustomFieldTableSettingCompactSchema
>

export const CustomFieldTableSettingBaseSchema = CustomFieldTableSettingCompactSchema

export type CustomFieldTableSettingBase = Schema.Schema.Type<
  typeof CustomFieldTableSettingBaseSchema
>

export const CustomFieldTableSettingResponseSchema = (() => {
  const M0 = CustomFieldTableSettingCompactSchema
  const M1 = Schema.Struct({
    custom_field: Schema.optionalKey(
      (() => {
        const M0 = CustomFieldCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The custom field that is applied to the table.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    is_important: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '`is_important` is used in the Asana web application to determine if this custom field is displayed in the list/grid view of a table.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomFieldTableSettingResponse' })

export type CustomFieldTableSettingResponse = Schema.Schema.Type<
  typeof CustomFieldTableSettingResponseSchema
>

export const TableResponseSchema = (() => {
  const M0 = TableCompactSchema
  const M1 = Schema.Struct({
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this table was last modified.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Create-only*. The workspace or organization this table is associated with. Once created, tables cannot be moved to a different workspace. This attribute can only be specified at creation time.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    custom_field_settings: Schema.optionalKey(
      Schema.Array(CustomFieldTableSettingResponseSchema).annotate({
        description:
          'Array of custom field definitions that are enabled for the table. These represent which custom fields are available to records in the table, but do not include any values.',
        readOnly: true,
      }),
    ),
    default_access_level: Schema.optionalKey(
      Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
        description:
          'The default access level for users who join or are added as members of the table.',
        jsonSchemaExamples: ['viewer'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TableResponse' })

export type TableResponse = Schema.Schema.Type<typeof TableResponseSchema>

export const TagBaseSchema = (() => {
  const M0 = TagCompactSchema
  const M1 = Schema.Struct({
    color: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'dark-pink',
          'dark-green',
          'dark-blue',
          'dark-red',
          'dark-teal',
          'dark-brown',
          'dark-orange',
          'dark-purple',
          'dark-warm-gray',
          'light-pink',
          'light-green',
          'light-blue',
          'light-red',
          'light-teal',
          'light-brown',
          'light-orange',
          'light-purple',
          'light-warm-gray',
        ]),
      ).annotate({ description: 'Color of the tag.', jsonSchemaExamples: ['light-green'] }),
    ),
    notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Free-form textual information associated with the tag (i.e. its description).',
        jsonSchemaExamples: ['Mittens really likes the stuff from Humboldt.'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TagBase' })

export type TagBase = Schema.Schema.Type<typeof TagBaseSchema>

export const TagCreateTagForWorkspaceRequestSchema = (() => {
  const M0 = TagBaseSchema
  const M1 = Schema.Struct({
    followers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        jsonSchemaExamples: [['12345', '42563']],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TagCreateTagForWorkspaceRequest' })

export type TagCreateTagForWorkspaceRequest = Schema.Schema.Type<
  typeof TagCreateTagForWorkspaceRequestSchema
>

export const TagBaseRequestSchema = TagBaseSchema

export type TagBaseRequest = Schema.Schema.Type<typeof TagBaseRequestSchema>

export const TagCreateRequestSchema = (() => {
  const M0 = TagBaseSchema
  const M1 = Schema.Struct({
    followers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
        jsonSchemaExamples: [['12345', '42563']],
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({ description: 'Gid of an object.', jsonSchemaExamples: ['12345'] }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TagCreateRequest' })

export type TagCreateRequest = Schema.Schema.Type<typeof TagCreateRequestSchema>

export const TagUpdateRequestSchema = TagBaseSchema

export type TagUpdateRequest = Schema.Schema.Type<typeof TagUpdateRequestSchema>

export const TagResponseSchema = (() => {
  const M0 = TagBaseSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: 'Array of users following this tag.',
        readOnly: true,
      }),
    ),
    workspace: Schema.optionalKey(WorkspaceCompactSchema),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TagResponse' })

export type TagResponse = Schema.Schema.Type<typeof TagResponseSchema>

export const TaskAddFollowersRequestSchema = Schema.Struct({
  followers: Schema.Array(Schema.String).annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: [['13579', '321654']],
  }),
}).annotate({ identifier: 'TaskAddFollowersRequest' })

export type TaskAddFollowersRequest = Schema.Schema.Type<typeof TaskAddFollowersRequestSchema>

export const TaskAddProjectRequestSchema = Schema.Struct({
  project: Schema.String.annotate({
    description: 'The project to add the task to.',
    jsonSchemaExamples: ['13579'],
  }),
  insert_after: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A task in the project to insert the task after, or `null` to insert at the beginning of the list. When used with `section`, `null` will insert at the beginning of the specified section, otherwise the task must be in the specified section.',
      jsonSchemaExamples: ['124816'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A task in the project to insert the task before, or `null` to insert at the end of the list. When used with `section`, `null` will insert at the end of the specified section, otherwise the task must be in the specified section.',
      jsonSchemaExamples: ['432134'],
    }),
  ),
  section: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A section in the project to insert the task into. The task will be inserted at the bottom of the section unless combined with `insert_before: null` (end of section) or `insert_after: null` (beginning of section). Can also be combined with non-null `insert_before` or `insert_after` to position relative to a task within the section.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
}).annotate({ identifier: 'TaskAddProjectRequest' })

export type TaskAddProjectRequest = Schema.Schema.Type<typeof TaskAddProjectRequestSchema>

export const TaskAddTagRequestSchema = Schema.Struct({
  tag: Schema.String.annotate({
    description: "The tag's gid to add to the task.",
    jsonSchemaExamples: ['13579'],
  }),
}).annotate({ identifier: 'TaskAddTagRequest' })

export type TaskAddTagRequest = Schema.Schema.Type<typeof TaskAddTagRequestSchema>

export const TaskBaseSchema = (() => {
  const M0 = TaskCompactSchema
  const M1 = Schema.Struct({
    approval_status: Schema.optionalKey(
      Schema.Literals(['pending', 'approved', 'rejected', 'changes_requested']).annotate({
        description:
          '*Conditional* Reflects the approval status of this task. This field is kept in sync with `completed`, meaning `pending` translates to false while `approved`, `rejected`, and `changes_requested` translate to true. If you set completed to true, this field will be set to `approved`.',
        jsonSchemaExamples: ['pending'],
      }),
    ),
    assignee_status: Schema.optionalKey(
      Schema.Literals(['today', 'upcoming', 'later', 'new', 'inbox']).annotate({
        description:
          '*Deprecated* Scheduling status of this task for the user it is assigned to. This field can only be set if the assignee is non-null. Setting this field to "inbox" or "upcoming" inserts it at the top of the section, while the other options will insert at the bottom.',
        jsonSchemaExamples: ['upcoming'],
      }),
    ),
    assigned_by: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Unknown).annotate({
          description:
            'The user who assigned the task. This field is only returned when requesting it via opt_fields, and will be null if the task has no specific assigner (e.g., tasks created without an explicit assigner).',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    completed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the task is currently marked complete, false if not.',
        jsonSchemaExamples: [false],
      }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The time at which this task was completed, or null if the task is incomplete.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    completed_by: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Unknown).annotate({ readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    dependencies: Schema.optionalKey(
      Schema.Array(AsanaResourceSchema).annotate({
        description:
          '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that this task depends on. The objects contain only the gid of the dependency.',
        readOnly: true,
      }),
    ),
    dependents: Schema.optionalKey(
      Schema.Array(AsanaResourceSchema).annotate({
        description:
          '[Opt In](/docs/inputoutput-options). Array of resources referencing tasks that depend on this task. The objects contain only the ID of the dependent.',
        readOnly: true,
      }),
    ),
    due_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The UTC date and time on which this task is due, or null if the task has no due time. This takes an ISO 8601 date string in UTC and should not be used together with `due_on`.',
        jsonSchemaExamples: ['2019-09-15T02:06:58.147Z'],
      }),
    ),
    due_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The localized date on which this task is due, or null if the task has no due date. This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`.',
        jsonSchemaExamples: ['2019-09-15'],
      }),
    ),
    external: Schema.optionalKey(
      Schema.Struct({
        gid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1234'] })),
        data: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['A blob of information.'] }),
        ),
      }).annotate({
        description:
          '*OAuth Required*. *Conditional*. This field is returned only if external values are set or included by using [Opt In](/docs/inputoutput-options).\nThe external field allows you to store app-specific metadata on tasks, including a gid that can be used to retrieve tasks and a data blob that can store app-specific character strings. Note that you will need to authenticate with Oauth to access or modify this data. Once an external gid is set, you can use the notation `external:custom_gid` to reference your object anywhere in the API where you may use the original object gid. See the page on Custom External Data for more details.',
        jsonSchemaExamples: [{ gid: 'my_gid', data: 'A blob of information' }],
      }),
    ),
    html_notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/inputoutput-options). The notes of the text with formatting as HTML. See [rich text](/docs/rich-text).',
        jsonSchemaExamples: ['<body>Mittens <em>really</em> likes the stuff from Humboldt.</body>'],
      }),
    ),
    hearted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Deprecated - please use liked instead* True if the task is hearted by the authorized user, false if not.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    hearts: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description:
          '*Deprecated - please use likes instead* Array of likes for users who have hearted this task.',
        readOnly: true,
      }),
    ),
    has_subtasks_date_mismatch: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "[Opt In](/docs/inputoutput-options). True when one or more descendant subtasks have dates outside the task's own date range. This field reflects the latest computed rollup state and returns false when no rollup has been computed.",
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    is_rendered_as_separator: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '[Opt In](/docs/inputoutput-options). In some contexts tasks can be rendered as a visual separator; for instance, subtasks can appear similar to [sections](/reference/sections) without being true `section` objects. If a `task` object is rendered this way in any context it will have the property `is_rendered_as_separator` set to `true`. This parameter only applies to regular tasks with `resource_subtype` of `default_task`. Tasks with `resource_subtype` of `milestone`, `approval`, or custom task types will not have this property and cannot be rendered as separators.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    liked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the task is liked by the authorized user, false if not.',
        jsonSchemaExamples: [true],
      }),
    ),
    likes: Schema.optionalKey(
      Schema.Array(LikeSchema).annotate({
        description: 'Array of likes for users who have liked this task.',
        readOnly: true,
      }),
    ),
    memberships: Schema.optionalKey(
      Schema.Array(TaskMembershipSchema).annotate({
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\n*Create-only*. Array of projects this task is associated with and the section it is in. At task creation time, this array can be used to add the task to specific sections. After task creation, these associations can be modified using the `addProject` and `removeProject` endpoints. Note that over time, more types of memberships may be added to this property.',
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The time at which this task was last modified.\n\nThe following conditions will change `modified_at`:\n\n- story is created on a task\n- story is trashed on a task\n- attachment is trashed on a task\n- task is assigned or unassigned\n- custom field value is changed\n- the task itself is trashed\n- Or if any of the following fields are updated:\n  - completed\n  - name\n  - due_date\n  - description\n  - attachments\n  - items\n  - schedule_status\n\nThe following conditions will _not_ change `modified_at`:\n\n- moving to a new container (project, portfolio, etc)\n- comments being added to the task (but the stories they generate\n  _will_ affect `modified_at`)',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the task. This is generally a short sentence fragment that fits on a line in the UI for maximum readability. However, it can be longer.',
        jsonSchemaExamples: ['Buy catnip'],
      }),
    ),
    notes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Free-form textual information associated with the task (i.e. its description).',
        jsonSchemaExamples: ['Mittens really likes the stuff from Humboldt.'],
      }),
    ),
    num_hearts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          '*Deprecated - please use likes instead* The number of users who have hearted this task.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    num_likes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of users who have liked this task.',
        jsonSchemaExamples: [5],
        readOnly: true,
      }),
    ),
    num_subtasks: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '[Opt In](/docs/inputoutput-options). The number of subtasks on this task.\n',
        jsonSchemaExamples: [3],
        readOnly: true,
      }),
    ),
    start_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Date and time on which work begins for the task, or null if the task has no start time. This takes an ISO 8601 date string in UTC and should not be used together with `start_on`.\n*Note: `due_at` must be present in the request when setting or unsetting the `start_at` parameter.*',
        jsonSchemaExamples: ['2019-09-14T02:06:58.147Z'],
      }),
    ),
    start_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The day on which work begins for the task , or null if the task has no start date. This takes a date with `YYYY-MM-DD` format and should not be used together with `start_at`.\n*Note: `due_on` or `due_at` must be present in the request when setting or unsetting the `start_on` parameter.*',
        jsonSchemaExamples: ['2019-09-14'],
      }),
    ),
    actual_time_minutes: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_entries:read</code></p>\n\nThis value represents the sum of all the Time Tracking entries in the Actual Time field on a given Task. It is represented as a nullable long value.',
        jsonSchemaExamples: [200],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TaskBase' })

export type TaskBase = Schema.Schema.Type<typeof TaskBaseSchema>

export const TaskTemplateCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['task_template'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the task template.',
      jsonSchemaExamples: ['Packing list'],
    }),
  ),
})
  .annotate({
    description:
      'A *task template* is an object that allows new tasks to be created with a predefined setup.',
  })
  .annotate({ identifier: 'TaskTemplateCompact' })

export type TaskTemplateCompact = Schema.Schema.Type<typeof TaskTemplateCompactSchema>

export const TaskTemplateBaseSchema = TaskTemplateCompactSchema

export type TaskTemplateBase = Schema.Schema.Type<typeof TaskTemplateBaseSchema>

export const TaskTemplateRecipeCompactSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the task that will be created from this template.',
      jsonSchemaExamples: ['Bug Report'],
    }),
  ),
  task_resource_subtype: Schema.optionalKey(
    Schema.Literals(['default_task', 'milestone_task', 'approval_task']).annotate({
      description: 'The subtype of the task that will be created from this template.',
      jsonSchemaExamples: ['default_task'],
    }),
  ),
}).annotate({ identifier: 'TaskTemplateRecipeCompact' })

export type TaskTemplateRecipeCompact = Schema.Schema.Type<typeof TaskTemplateRecipeCompactSchema>

export const TaskTemplateRecipeSchema = (() => {
  const M0 = TaskTemplateRecipeCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Description of the task that will be created from this template.',
        jsonSchemaExamples: ['Please describe the bug you found and how to reproduce it.'],
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'HTML description of the task that will be created from this template. See [rich text](/docs/rich-text#reading-rich-text).',
        jsonSchemaExamples: ['Please describe the bug you found and how to reproduce it.'],
      }),
    ),
    memberships: Schema.optionalKey(
      Schema.Array(ProjectCompactSchema).annotate({
        description: 'Array of projects that the task created from this template will be added to',
      }),
    ),
    relative_start_on: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The number of days after the task has been instantiated on which that the task will start',
        jsonSchemaExamples: [1],
      }),
    ),
    relative_due_on: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The number of days after the task has been instantiated on which that the task will be due',
        jsonSchemaExamples: [2],
      }),
    ),
    due_time: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The time of day that the task will be due',
        jsonSchemaExamples: ['13:15:00.000Z'],
      }),
    ),
    dependencies: Schema.optionalKey(
      Schema.Array(TaskTemplateRecipeCompactSchema).annotate({
        description:
          'Array of task templates that the task created from this template will depend on',
      }),
    ),
    dependents: Schema.optionalKey(
      Schema.Array(TaskTemplateRecipeCompactSchema).annotate({
        description:
          'Array of task templates that will depend on the task created from this template',
      }),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description:
          'Array of users that will be added as followers to the task created from this template',
      }),
    ),
    attachments: Schema.optionalKey(
      Schema.Array(AttachmentCompactSchema).annotate({
        description:
          'Array of attachments that will be added to the task created from this template',
      }),
    ),
    subtasks: Schema.optionalKey(
      Schema.Array(TaskTemplateRecipeCompactSchema).annotate({
        description: 'Array of subtasks that will be added to the task created from this template',
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldCompactSchema).annotate({
        description:
          'Array of custom fields that will be added to the task created from this template',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TaskTemplateRecipe' })

export type TaskTemplateRecipe = Schema.Schema.Type<typeof TaskTemplateRecipeSchema>

export const TaskTemplateResponseSchema = (() => {
  const M0 = TaskTemplateBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the task template.',
        jsonSchemaExamples: ['Bug Report Template'],
      }),
    ),
    project: Schema.optionalKey(
      Schema.NullOr(ProjectCompactSchema).annotate({
        description: 'The project that this task template belongs to.',
      }),
    ),
    template: Schema.optionalKey(
      TaskTemplateRecipeSchema.annotate({
        description: 'The configuration for the task that will be created from this template.',
      }),
    ),
    created_by: Schema.optionalKey(
      UserCompactSchema.annotate({ description: 'The user who created this task template.' }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this task template was created.',
        jsonSchemaExamples: ['2019-01-01T00:00:00.000Z'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TaskTemplateResponse' })

export type TaskTemplateResponse = Schema.Schema.Type<typeof TaskTemplateResponseSchema>

export const TaskCountResponseSchema = Schema.Struct({
  num_tasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of tasks in a project.',
      jsonSchemaExamples: [200],
    }),
  ),
  num_incomplete_tasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of incomplete tasks in a project.',
      jsonSchemaExamples: [50],
    }),
  ),
  num_completed_tasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of completed tasks in a project.',
      jsonSchemaExamples: [150],
    }),
  ),
  num_milestones: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of milestones in a project.',
      jsonSchemaExamples: [10],
    }),
  ),
  num_incomplete_milestones: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of incomplete milestones in a project.',
      jsonSchemaExamples: [7],
    }),
  ),
  num_completed_milestones: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of completed milestones in a project.',
      jsonSchemaExamples: [3],
    }),
  ),
})
  .annotate({ description: 'A response object returned from the task count endpoint.' })
  .annotate({ identifier: 'TaskCountResponse' })

export type TaskCountResponse = Schema.Schema.Type<typeof TaskCountResponseSchema>

export const TaskDuplicateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the new task.',
      jsonSchemaExamples: ['New Task Name'],
    }),
  ),
  include: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /([notes|assignee|subtasks|attachments|tags|followers|projects|dates|dependencies|parent])(,\1)*/,
      ),
    ).annotate({
      description:
        'A comma-separated list of fields that will be duplicated to the new task.\n##### Fields\n- assignee\n- attachments\n- dates\n- dependencies\n- followers\n- notes\n- parent\n- projects\n- subtasks\n- tags',
      jsonSchemaExamples: [
        ['notes,assignee,subtasks,attachments,tags,followers,projects,dates,dependencies,parent'],
      ],
    }),
  ),
}).annotate({ identifier: 'TaskDuplicateRequest' })

export type TaskDuplicateRequest = Schema.Schema.Type<typeof TaskDuplicateRequestSchema>

export const TaskRemoveFollowersRequestSchema = Schema.Struct({
  followers: Schema.Array(Schema.String).annotate({
    description:
      'An array of strings identifying users. These can either be the string "me", an email, or the gid of a user.',
    jsonSchemaExamples: [['13579', '321654']],
  }),
}).annotate({ identifier: 'TaskRemoveFollowersRequest' })

export type TaskRemoveFollowersRequest = Schema.Schema.Type<typeof TaskRemoveFollowersRequestSchema>

export const TaskRemoveProjectRequestSchema = Schema.Struct({
  project: Schema.String.annotate({
    description: 'The project to remove the task from.',
    jsonSchemaExamples: ['13579'],
  }),
}).annotate({ identifier: 'TaskRemoveProjectRequest' })

export type TaskRemoveProjectRequest = Schema.Schema.Type<typeof TaskRemoveProjectRequestSchema>

export const TaskRemoveTagRequestSchema = Schema.Struct({
  tag: Schema.String.annotate({
    description: "The tag's gid to remove from the task.",
    jsonSchemaExamples: ['13579'],
  }),
}).annotate({ identifier: 'TaskRemoveTagRequest' })

export type TaskRemoveTagRequest = Schema.Schema.Type<typeof TaskRemoveTagRequestSchema>

export const TaskTemplateInstantiateTaskRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the new task. If not provided, the name of the task template will be used.',
      jsonSchemaExamples: ['New Task'],
    }),
  ),
}).annotate({ identifier: 'TaskTemplateInstantiateTaskRequest' })

export type TaskTemplateInstantiateTaskRequest = Schema.Schema.Type<
  typeof TaskTemplateInstantiateTaskRequestSchema
>

export const TaskRequestBaseSchema = (() => {
  const M0 = TaskBaseSchema
  const M1 = Schema.Struct({
    assignee: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
    assignee_section: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            '"{custom_field_gid}" => Value (can be text, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, object, or array (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        jsonSchemaExamples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
      }),
    ),
    custom_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "*Conditional:* You can only set custom_type if task `resource_subtype` is `custom`. GID or globally-unique identifier of a task's custom type. The type must be valid for tasks, and some Asana-created custom types cannot be assigned via the API; attempting either returns an error explaining which condition failed.",
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
    custom_type_status_option: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "*Conditional:* You can only set custom_type_status_option if task `resource_subtype` is `custom` GID or globally-unique identifier of a custom type's status option.",
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
    html_custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        jsonSchemaExamples: [
          {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
        ],
      }),
    ),
    parent: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Gid of a task.',
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TaskRequestBase' })

export type TaskRequestBase = Schema.Schema.Type<typeof TaskRequestBaseSchema>

export const TaskCreateRequestSchema = (() => {
  const M0 = TaskRequestBaseSchema
  const M1 = Schema.Struct({
    followers: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description:
            'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
        }),
      ).annotate({
        description:
          '*Create-Only* An array of strings identifying users. These can either be the string "me", an email, or the gid of a user. In order to change followers on an existing task use `addFollowers` and `removeFollowers`.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Gid of a project.' })).annotate({
        description:
          '*Create-Only* Array of project gids. In order to change projects on an existing task use `addProject` and `removeProject`.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ description: 'Gid of a tag.' })).annotate({
        description:
          '*Create-Only* Array of tag gids. In order to change tags on an existing task use `addTag` and `removeTag`.',
        jsonSchemaExamples: [['12345']],
      }),
    ),
    workspace: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Gid of a workspace.',
        jsonSchemaExamples: ['12345'],
        readOnly: false,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TaskCreateRequest' })

export type TaskCreateRequest = Schema.Schema.Type<typeof TaskCreateRequestSchema>

export const TaskUpdateRequestSchema = TaskRequestBaseSchema

export type TaskUpdateRequest = Schema.Schema.Type<typeof TaskUpdateRequestSchema>

export const TaskResponseSchema = (() => {
  const M0 = TaskBaseSchema
  const M1 = Schema.Struct({
    assignee: Schema.optionalKey(Schema.NullOr(UserCompactSchema)),
    assignee_section: Schema.optionalKey(
      (() => {
        const M0 = SectionCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'The *assignee section* is a subdivision of a project that groups tasks together in the assignee\'s "My tasks" list. It can either be a header above a list of tasks in a list view or a column in a board view of "My tasks."\nThe `assignee_section` property will be returned in the response only if the request was sent by the user who is the assignee of the task. Note that you can only write to `assignee_section` with the gid of an existing section visible in the user\'s "My tasks" list.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldResponseSchema).annotate({
        description:
          'Array of custom field values applied to the task. These represent the custom field values recorded on this project for a particular custom field. For example, these custom field values will contain an `enum_value` property for custom fields of type `enum`, a `text_value` property for custom fields of type `text`, and so on. Please note that the `gid` returned on each custom field value *is identical* to the `gid` of the custom field, which allows referencing the custom field metadata through the `/custom_fields/custom_field_gid` endpoint. The array includes custom fields from projects the task belongs to directly and from projects inherited from its full ancestor chain.',
        readOnly: true,
      }),
    ),
    custom_type: Schema.optionalKey(Schema.NullOr(CustomTypeCompactSchema)),
    custom_type_status_option: Schema.optionalKey(
      Schema.NullOr(CustomTypeStatusOptionCompactSchema),
    ),
    followers: Schema.optionalKey(
      Schema.Array(UserCompactSchema).annotate({
        description: 'Array of users following this task.',
        readOnly: true,
      }),
    ),
    parent: Schema.optionalKey(
      (() => {
        const M0 = TaskCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'The parent of this task, or `null` if this is not a subtask. This property cannot be modified using a PUT request but you can change it with the `setParent` endpoint. You can create subtasks by using the subtasks endpoint.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    projects: Schema.optionalKey(
      Schema.Array(ProjectCompactSchema).annotate({
        description:
          '*Create-only.* Array of projects this task is directly associated with. At task creation time, this array can be used to add the task to many projects at once. After task creation, these associations can be modified using the addProject and removeProject endpoints.',
        readOnly: true,
      }),
    ),
    effective_memberships: Schema.optionalKey(
      Schema.Array(EffectiveTaskMembershipSchema).annotate({
        description:
          '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>projects:read</code>, <code>project_sections:read</code></p>\n\nOpt-in, read-only. The union of direct and inherited memberships for this task. If the task is both directly associated with and inherits the same project, the direct membership takes precedence.',
        readOnly: true,
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(TagCompactSchema).annotate({
        description:
          'Array of tags associated with this task. In order to change tags on an existing task use `addTag` and `removeTag`.',
        jsonSchemaExamples: [[{ gid: '59746', name: 'Grade A' }]],
        readOnly: true,
      }),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Create-only*. The workspace this task is associated with. Once created, task cannot be moved to a different workspace. This attribute can only be specified at creation time.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/1/12345/task/123456789'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TaskResponse' })

export type TaskResponse = Schema.Schema.Type<typeof TaskResponseSchema>

export const TaskSetParentRequestSchema = Schema.Struct({
  parent: Schema.String.annotate({
    description: 'The new parent of the task, or `null` for no parent.',
    jsonSchemaExamples: ['987654'],
  }),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A subtask of the parent to insert the task after, or `null` to insert at the beginning of the list.',
      jsonSchemaExamples: ['null'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A subtask of the parent to insert the task before, or `null` to insert at the end of the list.',
      jsonSchemaExamples: ['124816'],
    }),
  ),
}).annotate({ identifier: 'TaskSetParentRequest' })

export type TaskSetParentRequest = Schema.Schema.Type<typeof TaskSetParentRequestSchema>

export const TeamAddUserRequestSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})
  .annotate({
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  })
  .annotate({ identifier: 'TeamAddUserRequest' })

export type TeamAddUserRequest = Schema.Schema.Type<typeof TeamAddUserRequestSchema>

export const TeamBaseSchema = TeamCompactSchema

export type TeamBase = Schema.Schema.Type<typeof TeamBaseSchema>

export const TeamMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['team_membership'],
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(UserCompactSchema),
  team: Schema.optionalKey(TeamCompactSchema),
  is_guest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Describes if the user is a guest in the team.',
      jsonSchemaExamples: [false],
    }),
  ),
  is_limited_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Describes if the user has limited access to the team.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  is_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Describes if the user is a team admin.',
      jsonSchemaExamples: [false],
    }),
  ),
})
  .annotate({ description: "This object represents a user's connection to a team." })
  .annotate({ identifier: 'TeamMembershipCompact' })

export type TeamMembershipCompact = Schema.Schema.Type<typeof TeamMembershipCompactSchema>

export const TeamMembershipBaseSchema = TeamMembershipCompactSchema

export type TeamMembershipBase = Schema.Schema.Type<typeof TeamMembershipBaseSchema>

export const TeamMembershipResponseSchema = TeamMembershipCompactSchema

export type TeamMembershipResponse = Schema.Schema.Type<typeof TeamMembershipResponseSchema>

export const TeamRemoveUserRequestSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})
  .annotate({
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  })
  .annotate({ identifier: 'TeamRemoveUserRequest' })

export type TeamRemoveUserRequest = Schema.Schema.Type<typeof TeamRemoveUserRequestSchema>

export const TeamRequestSchema = (() => {
  const M0 = TeamCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the team.\n',
        jsonSchemaExamples: ['All developers should be members of this team.'],
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The description of the team with formatting as HTML. See [rich text](/docs/rich-text).\n',
        jsonSchemaExamples: [
          '<body><em>All</em> developers should be members of this team.</body>',
        ],
      }),
    ),
    organization: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The organization/workspace the team belongs to. This must be the same organization you are in and cannot be changed once set.\n',
        jsonSchemaExamples: ['123456789'],
      }),
    ),
    visibility: Schema.optionalKey(
      Schema.Literals(['secret', 'request_to_join', 'public']).annotate({
        description: 'The visibility of the team to users in the same organization\n',
      }),
    ),
    edit_team_name_or_description_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can edit team name and description\n',
      }),
    ),
    edit_team_visibility_or_trash_team_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can edit team visibility and trash teams\n',
      }),
    ),
    member_invite_management_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can accept or deny member invites for a given team\n',
      }),
    ),
    guest_invite_management_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can accept or deny guest invites for a given team\n',
      }),
    ),
    join_request_management_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description:
          "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
      }),
    ),
    team_member_removal_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can remove team members\n',
      }),
    ),
    team_content_management_access_level: Schema.optionalKey(
      Schema.Literals(['no_restriction', 'only_team_admins']).annotate({
        description: 'Controls who can create and share content with the team\n',
      }),
    ),
    endorsed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the team has been endorsed\n',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TeamRequest' })

export type TeamRequest = Schema.Schema.Type<typeof TeamRequestSchema>

export const TeamResponseSchema = (() => {
  const M0 = TeamCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: '[Opt In](/docs/inputoutput-options). The description of the team.\n',
        jsonSchemaExamples: ['All developers should be members of this team.'],
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Opt In](/docs/inputoutput-options). The description of the team with formatting as HTML. See [rich text](/docs/rich-text#reading-rich-text).\n',
        jsonSchemaExamples: [
          '<body><em>All</em> developers should be members of this team.</body>',
        ],
      }),
    ),
    organization: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The organization/workspace the team belongs to.\n',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the object within Asana.',
        jsonSchemaExamples: ['https://app.asana.com/0/resource/123456789/list'],
        readOnly: true,
      }),
    ),
    visibility: Schema.optionalKey(
      Schema.Literals(['secret', 'request_to_join', 'public']).annotate({
        description: 'The visibility of the team to users in the same organization\n',
      }),
    ),
    edit_team_name_or_description_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can edit team name and description\n',
      }),
    ),
    edit_team_visibility_or_trash_team_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can edit team visibility and trash teams\n',
      }),
    ),
    member_invite_management_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can accept or deny member invites for a given team\n',
      }),
    ),
    guest_invite_management_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can accept or deny guest invites for a given team\n',
      }),
    ),
    join_request_management_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description:
          "Controls who can accept or deny join team requests for a Membership by Request team. This field can only be updated when the team's `visibility` field is `request_to_join`.\n",
      }),
    ),
    team_member_removal_access_level: Schema.optionalKey(
      Schema.Literals(['all_team_members', 'only_team_admins']).annotate({
        description: 'Controls who can remove team members\n',
      }),
    ),
    team_content_management_access_level: Schema.optionalKey(
      Schema.Literals(['no_restriction', 'only_team_admins']).annotate({
        description: 'Controls who can create and share content with the team\n',
      }),
    ),
    endorsed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the team has been endorsed\n',
        jsonSchemaExamples: [false],
      }),
    ),
    custom_field_settings: Schema.optionalKey(
      Schema.Array(CustomFieldSettingResponseSchema).annotate({
        description: 'Array of Custom Field Settings applied to the team.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TeamResponse' })

export type TeamResponse = Schema.Schema.Type<typeof TeamResponseSchema>

export const TimePeriodBaseSchema = (() => {
  const M0 = TimePeriodCompactSchema
  const M1 = Schema.Struct({ parent: Schema.optionalKey(Schema.NullOr(TimePeriodCompactSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TimePeriodBase' })

export type TimePeriodBase = Schema.Schema.Type<typeof TimePeriodBaseSchema>

export const TimePeriodResponseSchema = TimePeriodBaseSchema

export type TimePeriodResponse = Schema.Schema.Type<typeof TimePeriodResponseSchema>

export const UserBaseSchema = UserCompactSchema

export type UserBase = Schema.Schema.Type<typeof UserBaseSchema>

export const UserRequestSchema = UserCompactSchema

export type UserRequest = Schema.Schema.Type<typeof UserRequestSchema>

export const UserUpdateRequestSchema = (() => {
  const M0 = UserCompactSchema
  const M1 = Schema.Struct({
    custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            '"{custom_field_gid}" => Value (can be text, enum GID, a number, etc.). For date, use format "YYYY-MM-DD" (e.g., 2019-09-15). For date-time, use ISO 8601 date string in UTC (e.g., 2019-09-15T02:06:58.147Z).',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a custom field and its corresponding value is either an enum GID, string, number, or object (depending on the custom field type). See the [custom fields guide](/docs/custom-fields-guide) for details on creating and updating custom field values.',
        jsonSchemaExamples: [{ '5678904321': 'On Hold', '4578152156': 'Not Started' }],
      }),
    ),
    html_custom_fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description: '"{custom_field_gid}" => HTML string (e.g., "<body>Text content</body>")',
        }),
      ).annotate({
        description:
          'An object where each key is the GID of a text custom field and the corresponding value is a rich text HTML string. Only text-type custom fields support this parameter. Values must be wrapped in <body></body> tags. See the [custom fields guide](/docs/custom-fields-guide) and [rich text](/docs/rich-text) for details on supported formatting.',
        jsonSchemaExamples: [
          {
            '5678904321': '<body><strong>Bold text</strong></body>',
            '4578152156': '<body><code>Code block</code></body>',
          },
        ],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserUpdateRequest' })

export type UserUpdateRequest = Schema.Schema.Type<typeof UserUpdateRequestSchema>

export const UserBaseResponseSchema = (() => {
  const M0 = UserCompactSchema
  const M1 = Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description: "The user's email address.",
        jsonSchemaExamples: ['gsanchez@example.com'],
        readOnly: true,
      }),
    ),
    photo: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          image_21x21: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image of the user at 21x21 pixels.',
            }),
          ),
          image_27x27: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image of the user at 27x27 pixels.',
            }),
          ),
          image_36x36: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image of the user at 36x36 pixels.',
            }),
          ),
          image_60x60: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image of the user at 60x60 pixels.',
            }),
          ),
          image_128x128: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'PNG image of the user at 128x128 pixels.',
            }),
          ),
          image_1024x1024: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'JPEG image of the user at 1024x1024 pixels.',
            }),
          ),
        }),
      ).annotate({
        description:
          "A map of the user's profile photo in various sizes, or null if no photo is set. Sizes provided are 21, 27, 36, 60, 128, and 1024. All images are in PNG format, except for 1024 (which is in JPEG format).",
        jsonSchemaExamples: [
          {
            image_21x21: 'https://...',
            image_27x27: 'https://...',
            image_36x36: 'https://...',
            image_60x60: 'https://...',
            image_128x128: 'https://...',
            image_1024x1024: 'https://...',
          },
        ],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserBaseResponse' })

export type UserBaseResponse = Schema.Schema.Type<typeof UserBaseResponseSchema>

export const UserResponseSchema = (() => {
  const M0 = UserBaseResponseSchema
  const M1 = Schema.Struct({
    workspaces: Schema.optionalKey(
      Schema.Array(WorkspaceCompactSchema).annotate({
        description:
          'Workspaces and organizations this user may access.\nNote\\: The API will only return workspaces and organizations that also contain the authenticated user.',
        readOnly: true,
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(CustomFieldCompactSchema).annotate({ description: 'Array of Custom Fields.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserResponse' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const UserTaskListCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['user_task_list'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user task list.',
      jsonSchemaExamples: ['My tasks in My Workspace'],
    }),
  ),
  owner: Schema.optionalKey(
    UserCompactSchema.annotate({
      description:
        'The owner of the user task list, i.e. the person whose My Tasks is represented by this resource.',
      readOnly: true,
    }),
  ),
  workspace: Schema.optionalKey(
    WorkspaceCompactSchema.annotate({
      description: 'The workspace in which the user task list is located.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A user task list represents the tasks assigned to a particular user. It provides API access to a user’s [My tasks](https://asana.com/guide/help/fundamentals/my-tasks) view in Asana.',
  })
  .annotate({ identifier: 'UserTaskListCompact' })

export type UserTaskListCompact = Schema.Schema.Type<typeof UserTaskListCompactSchema>

export const UserTaskListBaseSchema = UserTaskListCompactSchema

export type UserTaskListBase = Schema.Schema.Type<typeof UserTaskListBaseSchema>

export const UserTaskListRequestSchema = UserTaskListCompactSchema

export type UserTaskListRequest = Schema.Schema.Type<typeof UserTaskListRequestSchema>

export const UserTaskListResponseSchema = UserTaskListCompactSchema

export type UserTaskListResponse = Schema.Schema.Type<typeof UserTaskListResponseSchema>

export const WebhookCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['webhook'],
      readOnly: true,
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the webhook will send events - if false it is considered inactive and will not generate events.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  resource: Schema.optionalKey(AsanaNamedResourceSchema),
  target: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to receive the HTTP POST.',
      jsonSchemaExamples: ['https://example.com/receive-webhook/7654'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Webhook objects represent the state of an active subscription for a server to be updated with information from Asana. This schema represents the subscription itself, not the objects that are sent to the server. For information on those please refer to the [event](/reference/events) schema.',
  })
  .annotate({ identifier: 'WebhookCompact' })

export type WebhookCompact = Schema.Schema.Type<typeof WebhookCompactSchema>

export const WebhookFilterSchema = Schema.Struct({
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the resource which created the event when modified; for example, to filter to changes on regular tasks this field should be set to `task`.',
      jsonSchemaExamples: ['task'],
    }),
  ),
  resource_subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource subtype of the resource that the filter applies to. This should be set to the same value as is returned on the `resource_subtype` field on the resources themselves.',
      jsonSchemaExamples: ['milestone'],
    }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of change on the **resource** to pass through the filter. For more information refer to `Event.action` in the [event](/reference/events) schema. This can be one of `changed`, `added`, `removed`, `deleted`, and `undeleted` depending on the nature of what has occurred on the resource.',
      jsonSchemaExamples: ['changed'],
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '*Conditional.* A whitelist of fields for events which will pass the filter when the resource is changed. These can be any combination of the fields on the resources themselves. This field is only valid for `action` of type `changed`\n*Note: Subscriptions created on higher-level resources such as a Workspace, Team, or Portfolio do not support fields.*',
      jsonSchemaExamples: [['due_at', 'due_on', 'dependencies']],
    }),
  ),
})
  .annotate({
    description:
      'A WebhookFilter can be passed on creation of a webhook in order to filter the types of actions that trigger delivery of an [event](/reference/events)',
  })
  .annotate({ identifier: 'WebhookFilter' })

export type WebhookFilter = Schema.Schema.Type<typeof WebhookFilterSchema>

export const WebhookRequestSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'A resource ID to subscribe to. Many Asana resources are valid to create webhooks on, but higher-level resources require filters.',
    jsonSchemaExamples: ['12345'],
  }),
  target: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The URL to receive the HTTP POST. The full URL will be used to deliver events from this webhook (including parameters) which allows encoding of application-specific state when the webhook is created.',
    jsonSchemaExamples: [
      'https://example.com/receive-webhook/7654?app_specific_param=app_specific_value',
    ],
  }),
  filters: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = WebhookFilterSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A set of filters to specify a whitelist for what types of events will be delivered.',
        })
        const M2 = Schema.Struct({})
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({
      description:
        'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    }),
  ),
}).annotate({ identifier: 'WebhookRequest' })

export type WebhookRequest = Schema.Schema.Type<typeof WebhookRequestSchema>

export const WebhookResponseSchema = (() => {
  const M0 = WebhookCompactSchema
  const M1 = Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    last_failure_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp when the webhook last received an error when sending an event to the target.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    last_failure_content: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The contents of the last error response sent to the webhook when attempting to deliver events to the target.',
        jsonSchemaExamples: ['500 Server Error\\n\\nCould not complete the request'],
        readOnly: true,
      }),
    ),
    last_success_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp when the webhook last successfully sent an event to the target.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    delivery_retry_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of times the webhook has retried delivery of events to the target (resets after a successful attempt).',
        jsonSchemaExamples: [3],
        readOnly: true,
      }),
    ),
    next_attempt_after: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp after which the webhook will next attempt to deliver an event to the target.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    failure_deletion_timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The timestamp when the webhook will be deleted if there is no successful attempt to deliver events to the target',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    filters: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = WebhookFilterSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'A set of filters to specify a whitelist for what types of events will be delivered.',
          })
          const M2 = Schema.Struct({})
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ).annotate({
        description:
          'Whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'WebhookResponse' })

export type WebhookResponse = Schema.Schema.Type<typeof WebhookResponseSchema>

export const WebhookUpdateRequestSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = WebhookFilterSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A set of filters to specify a whitelist for what types of events will be delivered.',
        })
        const M2 = Schema.Struct({})
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({
      description:
        'An array of WebhookFilter objects to specify a whitelist of filters to apply to events from this webhook. If a webhook event passes any of the filters the event will be delivered; otherwise no event will be sent to the receiving server.',
    }),
  ),
}).annotate({ identifier: 'WebhookUpdateRequest' })

export type WebhookUpdateRequest = Schema.Schema.Type<typeof WebhookUpdateRequestSchema>

export const WorkspaceAddUserRequestSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})
  .annotate({
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  })
  .annotate({ identifier: 'WorkspaceAddUserRequest' })

export type WorkspaceAddUserRequest = Schema.Schema.Type<typeof WorkspaceAddUserRequestSchema>

export const WorkspaceBaseSchema = WorkspaceCompactSchema

export type WorkspaceBase = Schema.Schema.Type<typeof WorkspaceBaseSchema>

export const WorkspaceMembershipCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['workspace_membership'],
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(UserCompactSchema),
  workspace: Schema.optionalKey(WorkspaceCompactSchema),
})
  .annotate({ description: 'This object determines if a user is a member of a workspace.' })
  .annotate({ identifier: 'WorkspaceMembershipCompact' })

export type WorkspaceMembershipCompact = Schema.Schema.Type<typeof WorkspaceMembershipCompactSchema>

export const WorkspaceMembershipBaseSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipBase = Schema.Schema.Type<typeof WorkspaceMembershipBaseSchema>

export const WorkspaceMembershipRequestSchema = WorkspaceMembershipCompactSchema

export type WorkspaceMembershipRequest = Schema.Schema.Type<typeof WorkspaceMembershipRequestSchema>

export const WorkspaceMembershipResponseSchema = (() => {
  const M0 = WorkspaceMembershipCompactSchema
  const M1 = Schema.Struct({
    user_task_list: Schema.optionalKey(
      UserTaskListCompactSchema.annotate({
        description: 'The user\'s "My tasks" in the workspace.',
        readOnly: true,
      }),
    ),
    is_active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the user is currently associated with the workspace. Returns `true` for users who have joined the workspace or have been invited but not yet accepted.',
        readOnly: true,
      }),
    ),
    is_admin: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Reflects if this user is an admin of the workspace.',
        readOnly: true,
      }),
    ),
    is_guest: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Reflects if this user is a guest of the workspace.',
        readOnly: true,
      }),
    ),
    is_view_only: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Reflects if this user has view only license in the workspace.',
        readOnly: true,
      }),
    ),
    vacation_dates: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          start_on: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace starts. This is a date with `YYYY-MM-DD` format.",
              jsonSchemaExamples: ['2022-11-05'],
              jsonSchemaDeprecated: true,
            }),
          ),
          end_on: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. The day on which the user's vacation in this workspace ends, or null if there is no end date. This is a date with `YYYY-MM-DD` format.",
              jsonSchemaExamples: ['2022-11-07'],
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ).annotate({
        description:
          '*Deprecated:* Use the [`/ooo_entries`](/reference/getoooentries) endpoints instead. Contains keys `start_on` and `end_on` for the vacation dates for the user in this workspace. If `start_on` is null, the entire `vacation_dates` object will be null. If `end_on` is before today, the entire `vacation_dates` object will be null.',
        jsonSchemaDeprecated: true,
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'WorkspaceMembershipResponse' })

export type WorkspaceMembershipResponse = Schema.Schema.Type<
  typeof WorkspaceMembershipResponseSchema
>

export const WorkspaceRemoveUserRequestSchema = Schema.Struct({
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string identifying a user. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})
  .annotate({
    description:
      'A user identification object for specification with the addUser/removeUser endpoints.',
  })
  .annotate({ identifier: 'WorkspaceRemoveUserRequest' })

export type WorkspaceRemoveUserRequest = Schema.Schema.Type<typeof WorkspaceRemoveUserRequestSchema>

export const WorkspaceRequestSchema = WorkspaceCompactSchema

export type WorkspaceRequest = Schema.Schema.Type<typeof WorkspaceRequestSchema>

export const WorkspaceResponseSchema = (() => {
  const M0 = WorkspaceCompactSchema
  const M1 = Schema.Struct({
    email_domains: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate(
        {
          description: 'The email domains that are associated with this workspace.',
          jsonSchemaExamples: [['asana.com']],
        },
      ),
    ),
    is_organization: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the workspace is an *organization*.',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'WorkspaceResponse' })

export type WorkspaceResponse = Schema.Schema.Type<typeof WorkspaceResponseSchema>

export const GoalMembershipResponseSchema = (() => {
  const M0 = GoalMembershipBaseSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Deprecated: new integrations should prefer the `member` field.* A *user* object represents an account in Asana that can be given access to various workspaces, projects, and tasks.',
          jsonSchemaDeprecated: true,
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Deprecated:* A *workspace* is the highest-level organizational unit in Asana. All projects and tasks have an associated workspace.',
          jsonSchemaDeprecated: true,
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GoalMembershipResponse' })

export type GoalMembershipResponse = Schema.Schema.Type<typeof GoalMembershipResponseSchema>

export const MembershipUpdateRequestSchema = Schema.Struct({
  access_level: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The role given to the member. Goals can have access levels `editor` or `commenter`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`.',
      jsonSchemaExamples: ['editor'],
    }),
  ),
}).annotate({ identifier: 'MembershipUpdateRequest' })

export type MembershipUpdateRequest = Schema.Schema.Type<typeof MembershipUpdateRequestSchema>

export const MembershipRequestSchema = Schema.Struct({
  access_level: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sets the access level for the member. Goals can have access levels `viewer`, `commenter`, `editor` or `admin`. Projects can have access levels `admin`, `editor` or `commenter`. Portfolios can have access levels `admin`, `editor` or `viewer`. Custom Fields can have access levels `admin`, `editor` or `user`. Tables accept `admin`, `editor`, or `viewer` on creation. Records accept `admin`, `editor`, `commenter`, or `viewer`.',
      jsonSchemaExamples: ['editor'],
    }),
  ),
}).annotate({ identifier: 'MembershipRequest' })

export type MembershipRequest = Schema.Schema.Type<typeof MembershipRequestSchema>

export const CreateMembershipRequestSchema = (() => {
  const M0 = MembershipRequestSchema
  const M1 = Schema.Struct({
    member: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The gid of the user or team.',
        jsonSchemaExamples: [12345],
      }),
    ),
    parent: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The gid of the `goal`, `project`, `portfolio`, `custom_type`, `custom_field`, `table`, or `record` to add the member to.',
        jsonSchemaExamples: ['987654'],
      }),
    ),
    role: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '*Deprecated: new integrations should use access_level* The role given to the member. Optional argument, will default to `commenter` for goals and the default project role for projects. Can be `editor` or `commenter` for goals. Can be `admin`,`editor` or `commenter` for projects.',
        jsonSchemaExamples: ['editor'],
        jsonSchemaDeprecated: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CreateMembershipRequest' })

export type CreateMembershipRequest = Schema.Schema.Type<typeof CreateMembershipRequestSchema>

export const MembershipResponseSchema = Schema.Union([
  GoalMembershipResponseSchema,
  ProjectMembershipCompactResponseSchema,
  PortfolioMembershipCompactSchema,
  CustomFieldMembershipCompactSchema,
  CustomTypeMembershipCompactSchema,
  TableMembershipCompactSchema,
  RecordMembershipCompactSchema,
]).annotate({ identifier: 'MembershipResponse' })

export type MembershipResponse = Schema.Schema.Type<typeof MembershipResponseSchema>

export const UpdateTimeTrackingEntryRequestSchema = Schema.Struct({
  duration_minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '*Optional*. Time in minutes tracked by the entry',
      jsonSchemaExamples: [12],
    }),
  ),
  entered_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        '*Optional*. The day that this entry is logged on. Defaults to today if no day specified',
      jsonSchemaExamples: ['2023-03-19'],
    }),
  ),
  attributable_to: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. The gid of the project which the time is attributable to.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
  assignee: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. The gid of the user which the time is attributed to.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  billable_status: Schema.optionalKey(
    Schema.Literals(['billable', 'nonBillable', 'notApplicable']).annotate({
      description:
        '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
      jsonSchemaExamples: ['billable'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
      jsonSchemaExamples: ['My description of work done on this entry'],
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
      jsonSchemaExamples: [['12345']],
    }),
  ),
}).annotate({ identifier: 'UpdateTimeTrackingEntryRequest' })

export type UpdateTimeTrackingEntryRequest = Schema.Schema.Type<
  typeof UpdateTimeTrackingEntryRequestSchema
>

export const CreateTimeTrackingEntryRequestSchema = Schema.Struct({
  duration_minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time in minutes tracked by the entry. Must be greater than 0',
      jsonSchemaExamples: [12],
    }),
  ),
  entered_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        '*Optional*. The day that this entry is logged on. Defaults to today if not specified',
      jsonSchemaExamples: ['2023-03-19'],
    }),
  ),
  attributable_to: Schema.optionalKey(
    Schema.String.annotate({
      description: '*Optional*. The gid of the project which the time is attributable to.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
  assignee: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "*Optional*. The gid of the user this entry's logged time is attributed to. Defaults to the current user; can only be set to another user if you're their time reviewer or an admin. Reviewer-submitter relationships require the Timesheets and Budgets add-on.",
      jsonSchemaExamples: ['12345'],
    }),
  ),
  billable_status: Schema.optionalKey(
    Schema.Literals(['billable', 'nonBillable', 'notApplicable']).annotate({
      description:
        '*Optional*. The current billable status of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
      jsonSchemaExamples: ['billable'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '*Optional*. The description of the entry. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
      jsonSchemaExamples: ['My description of work done on this entry'],
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '*Optional*. The gids of time tracking categories to assign to this time tracking entry. Existing categories will be overridden. Currently limited to a maximum of 1 category. This field requires the Timesheets and Budgets add-on; including it without the add-on returns a `402 Payment Required` error.',
      jsonSchemaExamples: [['12345']],
    }),
  ),
}).annotate({ identifier: 'CreateTimeTrackingEntryRequest' })

export type CreateTimeTrackingEntryRequest = Schema.Schema.Type<
  typeof CreateTimeTrackingEntryRequestSchema
>

export const TimeTrackingCategoryCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['time_tracking_category'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the time tracking category.',
      jsonSchemaExamples: ['Development'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.Literals([
      'none',
      'red',
      'orange',
      'yellow-orange',
      'yellow',
      'yellow-green',
      'green',
      'blue-green',
      'aqua',
      'blue',
      'indigo',
      'purple',
      'magenta',
      'hot-pink',
      'pink',
      'cool-gray',
    ]).annotate({
      description: 'The color associated with this category for display purposes.',
      jsonSchemaExamples: ['blue'],
    }),
  ),
})
  .annotate({
    description:
      "A *time tracking category* is a label that can be assigned to time tracking entries. Categories are workspace-scoped and allow users to classify logged time (e.g., 'Development', 'Meetings').",
  })
  .annotate({ identifier: 'TimeTrackingCategoryCompact' })

export type TimeTrackingCategoryCompact = Schema.Schema.Type<
  typeof TimeTrackingCategoryCompactSchema
>

export const TimeTrackingEntryCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['time_tracking_entry'],
      readOnly: true,
    }),
  ),
  duration_minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time in minutes tracked by the entry.',
      jsonSchemaExamples: [12],
    }),
  ),
  entered_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The day that this entry is logged on.',
      jsonSchemaExamples: ['2015-03-14'],
    }),
  ),
  attributable_to: Schema.optionalKey(
    (() => {
      const M0 = ProjectCompactSchema
      const M1 = Schema.Struct({}).annotate({
        description:
          "The attributable to project specifies which project's budget a time entry should be counted toward, if the task belongs to more than one project. If it only belongs to one project, it should be that project.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  assignee: Schema.optionalKey(
    (() => {
      const M0 = UserCompactSchema
      const M1 = Schema.Struct({}).annotate({
        description: "The user this entry's logged time is attributed to.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  created_by: Schema.optionalKey(
    (() => {
      const M0 = UserCompactSchema
      const M1 = Schema.Struct({}).annotate({
        description: 'User that created a time tracking entry.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  categories: Schema.optionalKey(
    Schema.Array(TimeTrackingCategoryCompactSchema).annotate({
      description:
        '<p><strong style={{ color: "#4573D2" }}>Full object requires scope: </strong><code>time_tracking_categories:read</code></p>\n\nThe categories linked to this time tracking entry.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'A generic Asana Resource, containing a globally unique identifier.' })
  .annotate({ identifier: 'TimeTrackingEntryCompact' })

export type TimeTrackingEntryCompact = Schema.Schema.Type<typeof TimeTrackingEntryCompactSchema>

export const TimeTrackingEntryBaseSchema = (() => {
  const M0 = TimeTrackingEntryCompactSchema
  const M1 = Schema.Struct({
    task: Schema.optionalKey(TaskCompactSchema.annotate({ readOnly: true })),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this resource was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    approval_status: Schema.optionalKey(
      Schema.Literals(['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED']).annotate({
        description: '*Optional*. The current approval status of the entry.',
        jsonSchemaExamples: ['DRAFT'],
        readOnly: true,
      }),
    ),
    billable_status: Schema.optionalKey(
      Schema.Literals(['billable', 'nonBillable', 'notApplicable']).annotate({
        description: '*Optional*. The current billable status of the entry.',
        jsonSchemaExamples: ['billable'],
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: '*Optional*. The description of the entry.',
        jsonSchemaExamples: ['My description of work done on this entry'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TimeTrackingEntryBase' })

export type TimeTrackingEntryBase = Schema.Schema.Type<typeof TimeTrackingEntryBaseSchema>

export const TimeTrackingCategoryResponseSchema = (() => {
  const M0 = TimeTrackingCategoryCompactSchema
  const M1 = Schema.Struct({
    is_archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TimeTrackingCategoryResponse' })

export type TimeTrackingCategoryResponse = Schema.Schema.Type<
  typeof TimeTrackingCategoryResponseSchema
>

export const TimeTrackingCategoryBaseRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the time tracking category (e.g., 'Development', 'Meetings').",
      jsonSchemaExamples: ['Development'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.Literals([
      'none',
      'red',
      'orange',
      'yellow-orange',
      'yellow',
      'yellow-green',
      'green',
      'blue-green',
      'aqua',
      'blue',
      'indigo',
      'purple',
      'magenta',
      'hot-pink',
      'pink',
      'cool-gray',
    ]).annotate({
      description: 'The color associated with this category for display purposes.',
      jsonSchemaExamples: ['blue'],
    }),
  ),
}).annotate({ identifier: 'TimeTrackingCategoryBaseRequest' })

export type TimeTrackingCategoryBaseRequest = Schema.Schema.Type<
  typeof TimeTrackingCategoryBaseRequestSchema
>

export const TimeTrackingCategoryCreateRequestSchema = (() => {
  const M0 = TimeTrackingCategoryBaseRequestSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      workspace: Schema.String.annotate({
        description: 'Globally unique identifier for the workspace.',
        jsonSchemaExamples: ['12345'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['name'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TimeTrackingCategoryCreateRequest' })

export type TimeTrackingCategoryCreateRequest = Schema.Schema.Type<
  typeof TimeTrackingCategoryCreateRequestSchema
>

export const TimeTrackingCategoryUpdateRequestSchema = (() => {
  const M0 = TimeTrackingCategoryBaseRequestSchema
  const M1 = Schema.Struct({
    is_archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '*Optional*. Whether the category is archived. Archived categories cannot be assigned to new time entries but remain visible on existing entries.',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TimeTrackingCategoryUpdateRequest' })

export type TimeTrackingCategoryUpdateRequest = Schema.Schema.Type<
  typeof TimeTrackingCategoryUpdateRequestSchema
>

export const CreateTimesheetApprovalStatusRequestSchema = Schema.Struct({
  user: Schema.String.annotate({
    description: 'Globally unique identifier for the user whose timesheet this is.',
    jsonSchemaExamples: ['12345'],
  }),
  workspace: Schema.String.annotate({
    description: 'Globally unique identifier for the workspace.',
    jsonSchemaExamples: ['12345'],
  }),
  start_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The start date of the timesheet week (must be a Monday or Sunday).',
    jsonSchemaExamples: ['2025-01-06'],
  }),
  end_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The end date of the timesheet week (must be the following Sunday for Monday starts, or the following Saturday for Sunday starts).',
    jsonSchemaExamples: ['2025-01-12'],
  }),
})
  .annotate({ description: 'A request to create a timesheet approval status.' })
  .annotate({ identifier: 'CreateTimesheetApprovalStatusRequest' })

export type CreateTimesheetApprovalStatusRequest = Schema.Schema.Type<
  typeof CreateTimesheetApprovalStatusRequestSchema
>

export const UpdateTimesheetApprovalStatusRequestSchema = Schema.Struct({
  approval_status: Schema.Literals(['submitted', 'draft', 'approved', 'rejected']).annotate({
    description:
      'The desired approval status to transition to. Valid transitions depend on the current status of the timesheet approval status.',
    jsonSchemaExamples: ['submitted'],
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional message to include with the transition (e.g., reason for approval or rejection).',
      jsonSchemaExamples: ['Approved by manager'],
    }),
  ),
})
  .annotate({ description: 'A request to update a timesheet approval status.' })
  .annotate({ identifier: 'UpdateTimesheetApprovalStatusRequest' })

export type UpdateTimesheetApprovalStatusRequest = Schema.Schema.Type<
  typeof UpdateTimesheetApprovalStatusRequestSchema
>

export const TimesheetApprovalStatusCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['timesheet_approval_status'],
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which this resource was created.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(
    UserCompactSchema.annotate({
      description: 'The user whose timesheet this approval status is for.',
      readOnly: true,
    }),
  ),
  workspace: Schema.optionalKey(
    WorkspaceCompactSchema.annotate({
      description: 'The workspace in which the timesheet approval status exists.',
      readOnly: true,
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The start date of the timesheet week.',
      jsonSchemaExamples: ['2025-01-06'],
      readOnly: true,
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The end date of the timesheet week.',
      jsonSchemaExamples: ['2025-01-12'],
      readOnly: true,
    }),
  ),
  approval_status: Schema.optionalKey(
    Schema.Literals(['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED']).annotate({
      description: 'The current approval status of the timesheet.',
      jsonSchemaExamples: ['DRAFT'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "A *timesheet approval status* object represents the approval status for a user's timesheet for a given week. It tracks whether the timesheet is in draft, submitted, approved, or rejected status.",
  })
  .annotate({ identifier: 'TimesheetApprovalStatusCompact' })

export type TimesheetApprovalStatusCompact = Schema.Schema.Type<
  typeof TimesheetApprovalStatusCompactSchema
>

export const TimesheetApprovalStatusResponseSchema = (() => {
  const M0 = TimesheetApprovalStatusCompactSchema
  const M1 = Schema.Struct({}).annotate({
    description: 'A full *timesheet approval status* object with all available fields.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TimesheetApprovalStatusResponse' })

export type TimesheetApprovalStatusResponse = Schema.Schema.Type<
  typeof TimesheetApprovalStatusResponseSchema
>

export const AccessRequestTargetIdCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['project'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A *target id* object represents the target resource that the requester wants access to.',
  })
  .annotate({ identifier: 'AccessRequestTargetIdCompact' })

export type AccessRequestTargetIdCompact = Schema.Schema.Type<
  typeof AccessRequestTargetIdCompactSchema
>

export const AccessRequestResponseSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['access_request'],
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The message included in the access request, if any.',
      jsonSchemaExamples: ['Please grant me access to this resource.'],
    }),
  ),
  approval_status: Schema.optionalKey(
    Schema.Literals(['pending', 'approved', 'denied']).annotate({
      description: 'The current approval status of the request.',
      jsonSchemaExamples: ['pending'],
    }),
  ),
  requester: Schema.optionalKey(
    UserCompactSchema.annotate({
      description: 'The user who made the access request.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    AccessRequestTargetIdCompactSchema.annotate({
      description: 'The target resource that the requester wants access to.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "A *access request* object represents a request to access a shareable resource within Asana. It includes the requester's information, approval status, and target resource details.",
  })
  .annotate({ identifier: 'AccessRequestResponse' })

export type AccessRequestResponse = Schema.Schema.Type<typeof AccessRequestResponseSchema>

export const AccessRequestCreateRequestSchema = Schema.Struct({
  target: Schema.String.annotate({
    description:
      'The access requestable object that the user is requesting access to. This is the gid of the target. Supports projects and portfolios.',
    jsonSchemaExamples: ['12345'],
  }),
  message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The optional message to include with the access request. This can be used to provide context or additional information about the request.',
      jsonSchemaExamples: ["I'm looking to request access to this item."],
    }),
  ),
})
  .annotate({ description: 'A request to create shareable access for a user.' })
  .annotate({ identifier: 'AccessRequestCreateRequest' })

export type AccessRequestCreateRequest = Schema.Schema.Type<typeof AccessRequestCreateRequestSchema>

export const AccessRequestApproveRequestSchema = Schema.Struct({
  access_request_gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the access request that the user is approving.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})
  .annotate({ description: 'A request to approve access for a user.' })
  .annotate({ identifier: 'AccessRequestApproveRequest' })

export type AccessRequestApproveRequest = Schema.Schema.Type<
  typeof AccessRequestApproveRequestSchema
>

export const AccessRequestRejectRequestSchema = Schema.Struct({
  access_request_gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the access request that the user is rejecting.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
})
  .annotate({ description: 'A request to reject access for a user.' })
  .annotate({ identifier: 'AccessRequestRejectRequest' })

export type AccessRequestRejectRequest = Schema.Schema.Type<typeof AccessRequestRejectRequestSchema>

export const ReactionCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the reaction object.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  emoji: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The emoji string used in the reaction.',
      jsonSchemaExamples: ['👍'],
    }),
  ),
  user: Schema.optionalKey(UserCompactSchema.annotate({ readOnly: true })),
})
  .annotate({ description: 'An emoji reaction on an object.' })
  .annotate({ identifier: 'ReactionCompact' })

export type ReactionCompact = Schema.Schema.Type<typeof ReactionCompactSchema>

export const RbacRoleCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['role'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the role.',
      jsonSchemaExamples: ['Developer'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the role.',
      jsonSchemaExamples: ['This role has exclusive access to create app and PAT tokens.'],
    }),
  ),
  is_standard_role: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the role is a standard role or a custom role. Defaults to `false`.',
      jsonSchemaExamples: [false],
    }),
  ),
})
  .annotate({
    description:
      'A *role* represents a group of permissions that can be assigned to a user or team.',
  })
  .annotate({ identifier: 'RbacRoleCompact' })

export type RbacRoleCompact = Schema.Schema.Type<typeof RbacRoleCompactSchema>

export const RbacRoleBaseSchema = (() => {
  const M0 = RbacRoleCompactSchema
  const M1 = Schema.Struct({
    creation_time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this role was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which this role was last modified.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    base_role_type: Schema.optionalKey(
      Schema.Literals(['guest', 'member', 'admin', 'super_admin', 'csm']).annotate({
        description: 'The base role type of the role.',
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Struct({
        create_app_authorization: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create app authorizations',
            jsonSchemaExamples: [true],
          }),
        ),
        create_pat_authorization: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create PAT authorizations',
            jsonSchemaExamples: [true],
          }),
        ),
        share_goal_with_domain: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create company-wide goals',
            jsonSchemaExamples: [true],
          }),
        ),
        share_portfolios_with_org: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Controls whether users with this role can create portfolios that are shared with the organization and share existing portfolios to the organization',
            jsonSchemaExamples: [true],
          }),
        ),
        assign_roles: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Controls whether users with this role can assign guest, member, and admin roles to other users',
            jsonSchemaExamples: [true],
          }),
        ),
        manage_roles: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create, edit, and delete roles',
            jsonSchemaExamples: [true],
          }),
        ),
        export_project_data: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can export project data',
            jsonSchemaExamples: [true],
          }),
        ),
        task_deletion_policy: Schema.optionalKey(
          Schema.Literals(['all', 'owned', 'none']).annotate({
            description: 'Determines what tasks users with this role are allowed to delete',
            jsonSchemaExamples: ['all'],
          }),
        ),
        download_mobile_attachments: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Controls whether users with this role can download attachments from mobile app',
            jsonSchemaExamples: [true],
          }),
        ),
        import_data: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can import data into the domain',
            jsonSchemaExamples: [true],
          }),
        ),
        create_global_custom_fields: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create global custom fields',
            jsonSchemaExamples: [true],
          }),
        ),
        upload_attachments: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can upload attachments',
            jsonSchemaExamples: [true],
          }),
        ),
        create_team: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create teams',
            jsonSchemaExamples: [true],
          }),
        ),
        allowed_guest_invites: Schema.optionalKey(
          Schema.Literals(['all', 'none']).annotate({
            description: 'Controls what type of email users with this role are allowed to invite',
            jsonSchemaExamples: ['all'],
          }),
        ),
        create_and_edit_ai_automations: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create and edit AI automations',
            jsonSchemaExamples: [true],
          }),
        ),
        proactive_ai: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can use proactive AI features',
            jsonSchemaExamples: [true],
          }),
        ),
        standard_ai: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can use standard AI features',
            jsonSchemaExamples: [true],
          }),
        ),
        create_and_edit_ai_teammates: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create and edit AI teammates',
            jsonSchemaExamples: [true],
          }),
        ),
        share_teams_with_org: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Controls whether users with this role can share teams with the organization',
            jsonSchemaExamples: [true],
          }),
        ),
        create_goal: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create goals',
            jsonSchemaExamples: [true],
          }),
        ),
        create_project: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create projects',
            jsonSchemaExamples: [true],
          }),
        ),
        create_read_only_link: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create read-only links',
            jsonSchemaExamples: [true],
          }),
        ),
        create_portfolio: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can create portfolios',
            jsonSchemaExamples: [true],
          }),
        ),
        view_public_teams: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Controls whether users with this role can view public teams',
            jsonSchemaExamples: [true],
          }),
        ),
        view_shared_with_org_projects: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Controls whether users with this role can view projects shared with the organization',
            jsonSchemaExamples: [true],
          }),
        ),
        view_shared_with_org_tasks: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Controls whether users with this role can view tasks shared with the organization',
            jsonSchemaExamples: [true],
          }),
        ),
        view_shared_with_org_portfolios: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Controls whether users with this role can view portfolios shared with the organization',
            jsonSchemaExamples: [true],
          }),
        ),
      }).annotate({ description: 'The permissions of the role.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RbacRoleBase' })

export type RbacRoleBase = Schema.Schema.Type<typeof RbacRoleBaseSchema>

export const RbacRoleResponseSchema = (() => {
  const M0 = RbacRoleBaseSchema
  const M1 = Schema.Struct({
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            '*Create-only*. The workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RbacRoleResponse' })

export type RbacRoleResponse = Schema.Schema.Type<typeof RbacRoleResponseSchema>

export const RbacRoleRequestSchema = (() => {
  const M0 = RbacRoleBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      base_role_type: Schema.Literals(['guest', 'member', 'admin']).annotate({
        description: 'The base role type of the role.',
      }),
      workspace: Schema.String.annotate({
        description:
          '*Create-only*. The GID of the workspace this role is associated with. Once created, roles cannot be moved to a different workspace. This attribute can only be specified at creation time.',
        jsonSchemaExamples: ['12345'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['name', 'description'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RbacRoleRequest' })

export type RbacRoleRequest = Schema.Schema.Type<typeof RbacRoleRequestSchema>

export const RbacRoleUpdateRequestSchema = RbacRoleBaseSchema

export type RbacRoleUpdateRequest = Schema.Schema.Type<typeof RbacRoleUpdateRequestSchema>

export const AiStudioRunCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['ai_studio_run'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A single AI Studio run (rule execution), representing the credits consumed by one execution of an AI Studio rule.',
  })
  .annotate({ identifier: 'AiStudioRunCompact' })

export type AiStudioRunCompact = Schema.Schema.Type<typeof AiStudioRunCompactSchema>

export const AiStudioRunResponseSchema = (() => {
  const M0 = AiStudioRunCompactSchema
  const M1 = Schema.Struct({
    rule: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          gid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1208111111111111'], readOnly: true }),
          ),
          resource_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['rule'], readOnly: true }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Auto-summarize incoming requests'],
              readOnly: true,
            }),
          ),
        }),
      ).annotate({
        description:
          'The rule (AutomationStep) that ran, as a compact reference. Non-null for both standalone rules and multi-step automation steps as long as the step still exists. `null` if the step was deleted after the run. The Rules API is not yet public, so this is not dereferenceable today, but the shape is forward-compatible (consumers can key off `rule.gid`).',
        readOnly: true,
      }),
    ),
    automation: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          gid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1208222222222222'], readOnly: true }),
          ),
          resource_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['automation'], readOnly: true }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Intake triage automation'],
              readOnly: true,
            }),
          ),
        }),
      ).annotate({
        description:
          'The multi-step automation (AutomationWorkflow) the step belonged to when it ran. `null` for standalone rules. Non-null for workflow steps regardless of whether the step itself was later deleted. Each step of a multi-step automation run is returned as its own row with the same `automation`, so group by `automation.gid` to reconstruct per-automation usage. Not dereferenceable yet (no public Automations API).',
        readOnly: true,
      }),
    ),
    rule_owner: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['owner@example.com'], readOnly: true }),
          ),
        }).annotate({ description: 'The user who owns the rule.', readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    triggered_by: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['runner@example.com'], readOnly: true }),
          ),
        }).annotate({
          description:
            'The user the run executed as, and to whom the credits are attributed. Usually the same as `rule_owner`, but can differ for chained or AI-teammate-triggered runs.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    triggering_container: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          gid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1206000000000001'], readOnly: true }),
          ),
          resource_type: Schema.optionalKey(
            Schema.Literals(['project', 'portfolio']).annotate({
              jsonSchemaExamples: ['project'],
              readOnly: true,
            }),
          ),
        }),
      ).annotate({
        description:
          'The object the rule lives in (its container) — a project or portfolio — as a compact reference. `null` if the container is unavailable.',
        readOnly: true,
      }),
    ),
    division: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          gid: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1205000000000003'], readOnly: true }),
          ),
          resource_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['division'], readOnly: true }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Engineering'], readOnly: true }),
          ),
        }),
      ).annotate({
        description:
          "The division the actor belonged to at the time of the run, as a compact reference. `null` when division metering is not enabled for the domain. Not dereferenceable yet (no public Division API); `name` reflects the division's current state.",
        readOnly: true,
      }),
    ),
    run_started_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the run was triggered.',
        jsonSchemaExamples: ['2026-05-01T14:03:12.000Z'],
        readOnly: true,
      }),
    ),
    run_completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          "When the run finished. `null` for runs that did not complete (e.g. cancelled). Runs still in progress don't appear in this endpoint (a usage record exists only once a run is metered), so this is non-null for every success/failed run.",
        jsonSchemaExamples: ['2026-05-01T14:03:15.220Z'],
        readOnly: true,
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['success', 'failed', 'cancelled']).annotate({
        description: 'The outcome of the run.',
        readOnly: true,
      }),
    ),
    model: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The LLM model used for the run.',
        jsonSchemaExamples: ['claude-sonnet-4-6'],
        readOnly: true,
      }),
    ),
    credits_used: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The number of credits consumed by the run.',
        jsonSchemaExamples: [12],
        readOnly: true,
      }),
    ),
    credit_source: Schema.optionalKey(
      Schema.Literals(['paid', 'free']).annotate({
        description: 'Whether the credits were drawn from a paid or free balance.',
        readOnly: true,
      }),
    ),
  }).annotate({
    description:
      'A single AI Studio run (rule execution). The `gid` is stable and serves as the de-duplication key for incremental loads.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AiStudioRunResponse' })

export type AiStudioRunResponse = Schema.Schema.Type<typeof AiStudioRunResponseSchema>

export const AiStudioSeatCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['ai_studio_seat'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      "A single AI Studio seat allocation, representing one user's access to AI Studio in the workspace.",
  })
  .annotate({ identifier: 'AiStudioSeatCompact' })

export type AiStudioSeatCompact = Schema.Schema.Type<typeof AiStudioSeatCompactSchema>

export const AiStudioSeatResponseSchema = (() => {
  const M0 = AiStudioSeatCompactSchema
  const M1 = Schema.Struct({
    user: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['user@example.com'], readOnly: true }),
          ),
        }).annotate({ description: 'The user who holds the seat.', readOnly: true })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    license: Schema.optionalKey(
      Schema.Literals(['ai_studio_plus', 'ai_studio_pro', 'ai_studio_max']).annotate({
        description:
          "The user's effective AI Studio license tier. `/seats` returns only paid seats, so the free tier is not included.",
        readOnly: true,
      }),
    ),
    state: Schema.optionalKey(
      Schema.Literals(['active', 'revoked', 'expired']).annotate({
        description: 'The state of the seat.',
        readOnly: true,
      }),
    ),
    assigned_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the seat was granted/assigned.',
        jsonSchemaExamples: ['2026-03-01T00:00:00.000Z'],
        readOnly: true,
      }),
    ),
    revoked_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the seat was revoked or expired. `null` for active seats.',
        readOnly: true,
      }),
    ),
    assigned_by: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The user who assigned the seat. `null` when assigned by the system.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  }).annotate({ description: 'A single AI Studio seat allocation (current snapshot).' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AiStudioSeatResponse' })

export type AiStudioSeatResponse = Schema.Schema.Type<typeof AiStudioSeatResponseSchema>

export const CommandCodingAgentSessionCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_coding_agent_session'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['launching', 'active', 'completed', 'failed']).annotate({
      description: 'The status of the session.',
      jsonSchemaExamples: ['active'],
    }),
  ),
})
  .annotate({
    description:
      'A *coding agent session* is a run of a coding agent on a Command ticket or to-do.',
  })
  .annotate({ identifier: 'CommandCodingAgentSessionCompact' })

export type CommandCodingAgentSessionCompact = Schema.Schema.Type<
  typeof CommandCodingAgentSessionCompactSchema
>

export const CommandCodeChangeSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_code_change'],
      readOnly: true,
    }),
  ),
  provider: Schema.optionalKey(
    Schema.Literals(['github', 'gitlab']).annotate({
      description:
        'The code hosting integration the code change comes from. New integrations add values, so accept unknown ones.',
      jsonSchemaExamples: ['github'],
      readOnly: true,
    }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of the code change in its repository.',
      jsonSchemaExamples: [42],
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the code change.',
      jsonSchemaExamples: ['Add code_changes to the ticket object'],
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the code change on the code hosting site.',
      jsonSchemaExamples: ['https://github.com/octo-org/octo-repo/pull/42'],
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['draft', 'open', 'queued', 'merged', 'closed'])).annotate({
      description: 'The state of the code change.',
      jsonSchemaExamples: ['open'],
      readOnly: true,
    }),
  ),
  repository: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the repository.',
          jsonSchemaExamples: ['octo-repo'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A link to the repository.',
          jsonSchemaExamples: ['https://github.com/octo-org/octo-repo'],
        }),
      ),
    }).annotate({ description: 'The repository the code change belongs to.', readOnly: true }),
  ),
  author: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        username: Schema.optionalKey(
          Schema.String.annotate({
            description: "The author's username on the code hosting site.",
            jsonSchemaExamples: ['octocat'],
          }),
        ),
      }),
    ).annotate({
      description: "The account that opened the code change, or `null` when it isn't known.",
      readOnly: true,
    }),
  ),
  coding_agent_session: Schema.optionalKey(
    (() => {
      const M0 = CommandCodingAgentSessionCompactSchema
      const M1 = Schema.NullOr(Schema.Struct({})).annotate({
        description:
          'The coding agent session that opened the code change, or `null` when no coding agent session opened it.',
        readOnly: true,
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time at which the code change was opened on the code hosting site.',
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
  merged_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: "The time at which the code change was merged, or `null` if it isn't merged.",
      jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A *code change* is a pull request or merge request linked to a Command ticket by a code hosting integration.',
  })
  .annotate({ identifier: 'CommandCodeChange' })

export type CommandCodeChange = Schema.Schema.Type<typeof CommandCodeChangeSchema>

export const CommandCodingAgentCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_coding_agent'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the coding agent.',
      jsonSchemaExamples: ['Cursor'],
    }),
  ),
})
  .annotate({
    description:
      'A *coding agent* is a third-party agent, such as Cursor, that can work on Command tickets and to-dos.',
  })
  .annotate({ identifier: 'CommandCodingAgentCompact' })

export type CommandCodingAgentCompact = Schema.Schema.Type<typeof CommandCodingAgentCompactSchema>

export const CommandCodingAgentResponseSchema = (() => {
  const M0 = CommandCodingAgentCompactSchema
  const M1 = Schema.Struct({
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The workspace the coding agent is set up in.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CommandCodingAgentResponse' })

export type CommandCodingAgentResponse = Schema.Schema.Type<typeof CommandCodingAgentResponseSchema>

export const CommandTicketCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_ticket'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the ticket.',
      jsonSchemaExamples: ['Add the to-do endpoints'],
    }),
  ),
  short_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Human-readable ID made of the teamspace's ticket prefix and a number. `null` when the ticket has no teamspace.",
      jsonSchemaExamples: ['CODE-42'],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'A *ticket* is a piece of work in a Command teamspace, a release, or both.',
  })
  .annotate({ identifier: 'CommandTicketCompact' })

export type CommandTicketCompact = Schema.Schema.Type<typeof CommandTicketCompactSchema>

export const CommandTodoCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_todo'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the to-do.',
      jsonSchemaExamples: ['Write the tests'],
    }),
  ),
})
  .annotate({ description: 'A *to-do* is a checklist item on a Command ticket.' })
  .annotate({ identifier: 'CommandTodoCompact' })

export type CommandTodoCompact = Schema.Schema.Type<typeof CommandTodoCompactSchema>

export const CommandCodingAgentSessionResponseSchema = (() => {
  const M0 = CommandCodingAgentSessionCompactSchema
  const M1 = Schema.Struct({
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The workspace the session runs in.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    coding_agent: Schema.optionalKey(
      (() => {
        const M0 = CommandCodingAgentCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The coding agent running the session.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    target: Schema.optionalKey(
      Schema.Union([CommandTicketCompactSchema, CommandTodoCompactSchema]).annotate({
        description: 'The ticket or to-do the session works on.',
        readOnly: true,
      }),
    ),
    fail_reason: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'missing_api_key',
          'missing_teamspace',
          'missing_settings',
          'provider_error',
        ]),
      ).annotate({
        description: 'Why the session failed. `null` unless `status` is `failed`.',
        jsonSchemaExamples: ['missing_settings'],
        readOnly: true,
      }),
    ),
    external_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "A link to the session in the coding agent's own app, once the agent has started it.",
        jsonSchemaExamples: ['https://cursor.com/agents/bc-123'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The user who started the session.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the session was started.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CommandCodingAgentSessionResponse' })

export type CommandCodingAgentSessionResponse = Schema.Schema.Type<
  typeof CommandCodingAgentSessionResponseSchema
>

export const CommandCodingAgentSessionCreateRequestSchema = Schema.Struct({
  target: Schema.String.annotate({
    description: 'The gid of the ticket or to-do to start the session on.',
    jsonSchemaExamples: ['12345'],
  }),
  coding_agent: Schema.String.annotate({
    description:
      "The gid of the coding agent to run the session. It must be set up in the target's workspace.",
    jsonSchemaExamples: ['12345'],
  }),
  repository_urls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        "The URLs of the repositories the coding agent works in. Each must be a repository the user's coding agent connection can access. Coding agents that work in a single repository accept at most one URL. Defaults to the repositories set for the target's teamspace and the user.",
      jsonSchemaExamples: [['https://github.com/acme/frontend']],
    }),
  ),
}).annotate({ identifier: 'CommandCodingAgentSessionCreateRequest' })

export type CommandCodingAgentSessionCreateRequest = Schema.Schema.Type<
  typeof CommandCodingAgentSessionCreateRequestSchema
>

export const CommandLabelCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_label'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the label.',
      jsonSchemaExamples: ['Bug bash'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color of the label. Defaults to `none`.',
      jsonSchemaExamples: ['blue'],
    }),
  ),
})
  .annotate({
    description: 'A *label* categorizes Command tickets. Each teamspace has its own labels.',
  })
  .annotate({ identifier: 'CommandLabelCompact' })

export type CommandLabelCompact = Schema.Schema.Type<typeof CommandLabelCompactSchema>

export const CommandLabelCreateRequestSchema = Schema.Struct({
  teamspace: Schema.String.annotate({
    description: 'The gid of the teamspace to add the label to.',
    jsonSchemaExamples: ['67890'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the label. Leading and trailing spaces are removed.',
    jsonSchemaExamples: ['Bug bash'],
  }),
  color: Schema.optionalKey(
    Schema.Literals([
      'none',
      'red',
      'orange',
      'yellow-orange',
      'yellow',
      'yellow-green',
      'green',
      'blue-green',
      'aqua',
      'blue',
      'indigo',
      'purple',
      'magenta',
      'hot-pink',
      'pink',
      'cool-gray',
    ]).annotate({
      description: 'The color of the label. Defaults to `none`.',
      jsonSchemaExamples: ['blue'],
    }),
  ),
}).annotate({ identifier: 'CommandLabelCreateRequest' })

export type CommandLabelCreateRequest = Schema.Schema.Type<typeof CommandLabelCreateRequestSchema>

export const CommandReleaseCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_release'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the release.',
      jsonSchemaExamples: ['Command API v1'],
    }),
  ),
})
  .annotate({ description: 'A *release* groups Command tickets that ship together.' })
  .annotate({ identifier: 'CommandReleaseCompact' })

export type CommandReleaseCompact = Schema.Schema.Type<typeof CommandReleaseCompactSchema>

export const CommandTeamspaceCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_teamspace'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the teamspace.',
      jsonSchemaExamples: ['Platform'],
    }),
  ),
  is_archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '*Read-only*. True if the teamspace is archived, false if not.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'A *teamspace* is where a software team plans and tracks its work in Command.',
  })
  .annotate({ identifier: 'CommandTeamspaceCompact' })

export type CommandTeamspaceCompact = Schema.Schema.Type<typeof CommandTeamspaceCompactSchema>

export const CommandReleaseResponseSchema = (() => {
  const M0 = CommandReleaseCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The release's description as plain text.",
        jsonSchemaExamples: ['Everything that ships with the first Command API.'],
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The release's description with formatting as HTML. See [rich text](/docs/rich-text).",
        jsonSchemaExamples: ['<body>Everything that ships with the first Command API.</body>'],
      }),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The workspace the release belongs to.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    owner: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({ description: 'The release owner.' })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    start_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'The day work on the release starts.',
        jsonSchemaExamples: ['2026-11-02'],
      }),
    ),
    due_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'The day the release is due.',
        jsonSchemaExamples: ['2026-12-14'],
      }),
    ),
    is_completed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the release is complete.',
        jsonSchemaExamples: [false],
      }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          "The time at which the release was completed, or `null` if it isn't completed.",
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'on_track',
          'at_risk',
          'off_track',
          'on_hold',
          'not_started',
          'complete',
          'dropped',
        ]),
      ).annotate({
        description:
          "The release's status, or `null` if it has none. Where release status is set by users, this is the status of the latest status update. Otherwise Command derives it from the forecast.",
        jsonSchemaExamples: ['on_track'],
        readOnly: true,
      }),
    ),
    forecast: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          "The day Command forecasts work on the release to complete, or `null` if the release is complete or Command can't forecast it yet.",
        jsonSchemaExamples: ['2026-12-10'],
        readOnly: true,
      }),
    ),
    teamspaces: Schema.optionalKey(
      Schema.Array(CommandTeamspaceCompactSchema).annotate({
        description: 'The teamspaces the release is linked to.',
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the release was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the release was last changed.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the release in Command.',
        jsonSchemaExamples: ['https://app.asana.com/1/12345/dev/release/987654'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CommandReleaseResponse' })

export type CommandReleaseResponse = Schema.Schema.Type<typeof CommandReleaseResponseSchema>

export const CommandReleaseCreateRequestSchema = Schema.Struct({
  workspace: Schema.String.annotate({
    description: 'The gid of the workspace to create the release in.',
    jsonSchemaExamples: ['12345'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the release.',
    jsonSchemaExamples: ['Command API v1'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The release's description as plain text. Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['Everything that ships with the first Command API.'],
    }),
  ),
  html_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['<body>Everything that ships with the first Command API.</body>'],
    }),
  ),
  owner: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The release owner. This can either be the string "me", an email, or the gid of a user. Defaults to the user who creates the release. `null` creates the release without an owner.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  start_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description: "The day work on the release starts. Needs a `due_on` and can't be after it.",
      jsonSchemaExamples: ['2026-11-02'],
    }),
  ),
  due_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The day the release is due.', jsonSchemaExamples: ['2026-12-14'] }),
  ),
  teamspaces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The gids of the teamspaces to link the release to. The user needs admin access to each one.',
      jsonSchemaExamples: [['67890']],
    }),
  ),
}).annotate({ identifier: 'CommandReleaseCreateRequest' })

export type CommandReleaseCreateRequest = Schema.Schema.Type<
  typeof CommandReleaseCreateRequestSchema
>

export const CommandReleaseUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the release.',
      jsonSchemaExamples: ['Command API v1'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The release's description as plain text. Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['Everything that ships with the first Command API.'],
    }),
  ),
  html_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The release's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['<body>Everything that ships with the first Command API.</body>'],
    }),
  ),
  owner: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The release owner. This can either be the string "me", an email, or the gid of a user. `null` clears the owner.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  start_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "The day work on the release starts. Needs a `due_on` and can't be after it. `null` clears it.",
      jsonSchemaExamples: ['2026-11-02'],
    }),
  ),
  due_on: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description: 'The day the release is due. `null` clears it.',
      jsonSchemaExamples: ['2026-12-14'],
    }),
  ),
  is_completed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` completes the release, `false` reopens it.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'CommandReleaseUpdateRequest' })

export type CommandReleaseUpdateRequest = Schema.Schema.Type<
  typeof CommandReleaseUpdateRequestSchema
>

export const CommandReleaseTicketsRequestSchema = Schema.Struct({
  tickets: Schema.Array(Schema.String).annotate({
    description: 'The gids of the tickets.',
    jsonSchemaExamples: [['12345', '67890']],
  }),
}).annotate({ identifier: 'CommandReleaseTicketsRequest' })

export type CommandReleaseTicketsRequest = Schema.Schema.Type<
  typeof CommandReleaseTicketsRequestSchema
>

export const CommandReleaseTeamspacesRequestSchema = Schema.Struct({
  teamspaces: Schema.Array(Schema.String).annotate({
    description: 'The gids of the teamspaces. The user needs edit access to each one.',
    jsonSchemaExamples: [['12345', '67890']],
  }),
}).annotate({ identifier: 'CommandReleaseTeamspacesRequest' })

export type CommandReleaseTeamspacesRequest = Schema.Schema.Type<
  typeof CommandReleaseTeamspacesRequestSchema
>

export const CommandWorkStageCompactSchema = Schema.Struct({
  gid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Globally unique identifier of the resource, as a string.',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base type of this resource.',
      jsonSchemaExamples: ['command_work_stage'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the work stage.',
      jsonSchemaExamples: ['In review'],
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['unplanned', 'not_started', 'in_progress', 'completed', 'canceled']).annotate({
      description: 'The category of the work stage.',
      jsonSchemaExamples: ['in_progress'],
    }),
  ),
})
  .annotate({
    description:
      "A *work stage* is a step of a Command teamspace's workflow, such as In progress or In review.",
  })
  .annotate({ identifier: 'CommandWorkStageCompact' })

export type CommandWorkStageCompact = Schema.Schema.Type<typeof CommandWorkStageCompactSchema>

export const CommandTeamspaceResponseSchema = (() => {
  const M0 = CommandTeamspaceCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The teamspace's description as plain text.",
        jsonSchemaExamples: ['Everything the platform team is working on.'],
        readOnly: true,
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text).",
        jsonSchemaExamples: ['<body>Everything the platform team is working on.</body>'],
        readOnly: true,
      }),
    ),
    ticket_prefix: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The prefix of the ticket IDs in this teamspace: `CODE` gives `CODE-42`.',
        jsonSchemaExamples: ['CODE'],
        readOnly: true,
      }),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: 'The workspace the teamspace belongs to.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    owner: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The teamspace owner.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the teamspace was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the teamspace was last changed.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A url that points directly to the teamspace in Command.',
        jsonSchemaExamples: ['https://app.asana.com/1/12345/dev/space/67890'],
        readOnly: true,
      }),
    ),
    cycle_length_weeks: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The length of each cycle in weeks.',
        jsonSchemaExamples: [2],
        readOnly: true,
      }),
    ),
    cycle_start_on: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description: 'The start date of one cycle. All other cycles line up with it.',
        jsonSchemaExamples: ['2026-11-02'],
        readOnly: true,
      }),
    ),
    current_cycle: Schema.optionalKey(
      Schema.Struct({
        start_on: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: "The cycle's first day.", jsonSchemaExamples: ['2026-11-02'] }),
        ),
        end_on: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: "The cycle's last day.", jsonSchemaExamples: ['2026-11-15'] }),
        ),
      }).annotate({ description: 'The cycle that includes today (UTC).', readOnly: true }),
    ),
    work_stages: Schema.optionalKey(
      Schema.Array(CommandWorkStageCompactSchema).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). The teamspace's work stages. Use their gids to set a ticket's work stage.",
        readOnly: true,
      }),
    ),
    labels: Schema.optionalKey(
      Schema.Array(CommandLabelCompactSchema).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). The teamspace's labels that aren't archived. Use their gids to label the teamspace's tickets.",
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CommandTeamspaceResponse' })

export type CommandTeamspaceResponse = Schema.Schema.Type<typeof CommandTeamspaceResponseSchema>

export const CommandTeamspaceCreateRequestSchema = Schema.Struct({
  workspace: Schema.String.annotate({
    description: 'The gid of the workspace to create the teamspace in.',
    jsonSchemaExamples: ['12345'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the teamspace, 1 to 200 characters.',
    jsonSchemaExamples: ['Platform'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['Everything the platform team is working on.'],
    }),
  ),
  html_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['<body>Everything the platform team is working on.</body>'],
    }),
  ),
  ticket_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Defaults to a prefix derived from `name`.",
      jsonSchemaExamples: ['CODE'],
    }),
  ),
  cycle_length_weeks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The length of each cycle in weeks, 1 to 12. Defaults to 1.',
      jsonSchemaExamples: [2],
    }),
  ),
  cycle_start_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The start date of one cycle; all other cycles line up with it. Defaults to the Monday of the current week (UTC). No earlier than today minus (7 x `cycle_length_weeks` - 1) days.',
      jsonSchemaExamples: ['2026-11-02'],
    }),
  ),
}).annotate({ identifier: 'CommandTeamspaceCreateRequest' })

export type CommandTeamspaceCreateRequest = Schema.Schema.Type<
  typeof CommandTeamspaceCreateRequestSchema
>

export const CommandTeamspaceUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the teamspace, 1 to 200 characters.',
      jsonSchemaExamples: ['Platform'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The teamspace's description as plain text. Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['Everything the platform team is working on.'],
    }),
  ),
  html_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The teamspace's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['<body>Everything the platform team is working on.</body>'],
    }),
  ),
  ticket_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The prefix of the ticket IDs in this teamspace, 1 to 20 letters or digits, unused in the workspace. It's stored in upper case. Changing it changes the prefix of every existing ticket ID in the teamspace; the numbers stay the same.",
      jsonSchemaExamples: ['CODE'],
    }),
  ),
  cycle_length_weeks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The length of each cycle in weeks, 1 to 12. When only `cycle_length_weeks` changes, the current start date is kept and, if the cycle it starts no longer includes today, moved forward by whole cycles.',
      jsonSchemaExamples: [2],
    }),
  ),
  cycle_start_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The start date of one cycle; all other cycles line up with it. No earlier than today minus (7 x `cycle_length_weeks` - 1) days, so the cycle it starts includes today or begins later.',
      jsonSchemaExamples: ['2026-11-02'],
    }),
  ),
}).annotate({ identifier: 'CommandTeamspaceUpdateRequest' })

export type CommandTeamspaceUpdateRequest = Schema.Schema.Type<
  typeof CommandTeamspaceUpdateRequestSchema
>

export const CommandTicketResponseSchema = (() => {
  const M0 = CommandTicketCompactSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ticket's description as plain text.",
        jsonSchemaExamples: ['Return the full ticket object.'],
        readOnly: true,
      }),
    ),
    html_description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text).",
        jsonSchemaExamples: ['<body>Return the full ticket object.</body>'],
        readOnly: true,
      }),
    ),
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description:
            'The workspace the ticket belongs to, which is the workspace of its teamspace and releases.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    teamspace: Schema.optionalKey(
      (() => {
        const M0 = CommandTeamspaceCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'The teamspace the ticket belongs to. `null` when the ticket is only in releases.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['feature', 'bug', 'chore'])).annotate({
        description: "The ticket's type.",
        jsonSchemaExamples: ['feature'],
        readOnly: true,
      }),
    ),
    size: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['s', 'm', 'l', 'xl'])).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). The ticket's size, or `null` when the ticket has no size.",
        jsonSchemaExamples: ['m'],
        readOnly: true,
      }),
    ),
    work_stage: Schema.optionalKey(
      (() => {
        const M0 = CommandWorkStageCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            "The ticket's work stage, one of its teamspace's work stages. `null` when the ticket has no teamspace.",
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    is_completed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "`true` when the ticket's work stage is in the completed or canceled category.",
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: "The time at which the ticket was completed, or `null` if it isn't completed.",
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    assignee: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The user the ticket is assigned to.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    labels: Schema.optionalKey(
      Schema.Array(CommandLabelCompactSchema).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). The ticket's labels, from its teamspace's labels. Empty for a ticket without a teamspace. Set them on create with `labels` in the request body, and change them later with `/labels/add` and `/labels/remove`.",
        readOnly: true,
      }),
    ),
    releases: Schema.optionalKey(
      Schema.Array(CommandReleaseCompactSchema).annotate({
        description: 'The releases the ticket belongs to.',
        readOnly: true,
      }),
    ),
    dependencies: Schema.optionalKey(
      Schema.Array(
        Schema.Union([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]),
      ).annotate({
        description:
          '[Opt In](/docs/inputoutput-options). What this ticket waits on: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependencies` and `/tasks/{task_gid}/removeDependencies`.',
        readOnly: true,
      }),
    ),
    dependents: Schema.optionalKey(
      Schema.Array(
        Schema.Union([CommandTicketCompactSchema, CommandTodoCompactSchema, TaskCompactSchema]),
      ).annotate({
        description:
          '[Opt In](/docs/inputoutput-options). What waits on this ticket: Command tickets from any teamspace, Command to-dos and regular tasks, told apart by `resource_type`. Only items the user has access to are included. Change them with `/tasks/{task_gid}/addDependents` and `/tasks/{task_gid}/removeDependents`.',
        readOnly: true,
      }),
    ),
    todos: Schema.optionalKey(
      Schema.Array(CommandTodoCompactSchema).annotate({
        description: "The ticket's to-dos, in the order the ticket shows them.",
        readOnly: true,
      }),
    ),
    delegated_coding_agents: Schema.optionalKey(
      Schema.Array(CommandCodingAgentCompactSchema).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). Coding agents the ticket or one of its to-dos was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
        readOnly: true,
      }),
    ),
    coding_agent_sessions: Schema.optionalKey(
      Schema.Array(CommandCodingAgentSessionCompactSchema).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). Coding agent sessions started on the ticket or one of its to-dos that aren't archived, newest first.",
        readOnly: true,
      }),
    ),
    code_changes: Schema.optionalKey(
      Schema.Array(CommandCodeChangeSchema).annotate({
        description:
          '[Opt In](/docs/inputoutput-options). Pull requests and merge requests linked to the ticket by a code hosting integration. A pull request linked to several tickets appears on each of them.',
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the ticket was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the ticket was last changed.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A url that points directly to the ticket in Command. `null` when the ticket has no teamspace.',
        jsonSchemaExamples: ['https://app.asana.com/1/12345/dev/space/67890/ticket/321654'],
        readOnly: true,
      }),
    ),
    predicted_start_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). The day Command's forecast expects work on the ticket to start, or `null` when there's no forecast.",
        jsonSchemaExamples: ['2026-11-02'],
        readOnly: true,
      }),
    ),
    predicted_completion_on: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). The day Command's forecast expects the ticket to be completed, or `null` when there's no forecast.",
        jsonSchemaExamples: ['2026-11-13'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CommandTicketResponse' })

export type CommandTicketResponse = Schema.Schema.Type<typeof CommandTicketResponseSchema>

export const CommandTicketCreateRequestSchema = Schema.Struct({
  silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
  }),
  name: Schema.String.annotate({
    description: 'The name of the ticket.',
    jsonSchemaExamples: ['Add the to-do endpoints'],
  }),
  teamspace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The gid of the teamspace to create the ticket in. Send `teamspace`, `releases` or both.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  releases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The gids of the releases to add the ticket to. Required when `teamspace` isn't sent. A release that isn't linked to the ticket's teamspace yet gets linked.",
      jsonSchemaExamples: [['12345']],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ticket's description as plain text. Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['Return the full ticket object.'],
    }),
  ),
  html_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['<body>Return the full ticket object.</body>'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['feature', 'bug', 'chore']).annotate({
      description: "The ticket's type. Defaults to `feature`.",
      jsonSchemaExamples: ['bug'],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Literals(['s', 'm', 'l', 'xl']).annotate({
      description: "The ticket's size. Needs the workspace's Size field.",
      jsonSchemaExamples: ['m'],
    }),
  ),
  work_stage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The gid of one of the teamspace's work stages. If omitted, defaults to the teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise.",
      jsonSchemaExamples: ['12345'],
    }),
  ),
  assignee: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Gids of the teamspace's labels to put on the ticket. Needs a teamspace.",
      jsonSchemaExamples: [['12345']],
    }),
  ),
}).annotate({ identifier: 'CommandTicketCreateRequest' })

export type CommandTicketCreateRequest = Schema.Schema.Type<typeof CommandTicketCreateRequestSchema>

export const CommandTicketLabelsRequestSchema = Schema.Struct({
  labels: Schema.Array(Schema.String).annotate({
    description: 'The gids of the labels.',
    jsonSchemaExamples: [['12345', '67890']],
  }),
}).annotate({ identifier: 'CommandTicketLabelsRequest' })

export type CommandTicketLabelsRequest = Schema.Schema.Type<typeof CommandTicketLabelsRequestSchema>

export const CommandTicketUpdateRequestSchema = Schema.Struct({
  silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Suppresses ticket assignment and reassignment system stories and resulting notifications.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the ticket.',
      jsonSchemaExamples: ['Add the to-do endpoints'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ticket's description as plain text. Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['Return the full ticket object.'],
    }),
  ),
  html_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ticket's description with formatting as HTML. See [rich text](/docs/rich-text). Send `description` or `html_description`, not both.",
      jsonSchemaExamples: ['<body>Return the full ticket object.</body>'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['feature', 'bug', 'chore']).annotate({
      description: "The ticket's type.",
      jsonSchemaExamples: ['bug'],
    }),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['s', 'm', 'l', 'xl'])).annotate({
      description: "The ticket's size. `null` clears it. Needs the workspace's Size field.",
      jsonSchemaExamples: ['m'],
    }),
  ),
  work_stage: Schema.optionalKey(
    Schema.String.annotate({
      description: "The gid of one of the ticket's teamspace work stages.",
      jsonSchemaExamples: ['12345'],
    }),
  ),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The user to assign the ticket to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the ticket.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  teamspace: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The gid of the teamspace to put the ticket in, or `null` to take the ticket out of its teamspace. Moving a ticket to another teamspace sets its work stage to the new teamspace's unplanned stage when available and the ticket is unplanned, or to its not started stage otherwise. An explicit `work_stage` in the same request takes precedence. `null` needs the ticket to be in at least one release.",
      jsonSchemaExamples: ['12345'],
    }),
  ),
}).annotate({ identifier: 'CommandTicketUpdateRequest' })

export type CommandTicketUpdateRequest = Schema.Schema.Type<typeof CommandTicketUpdateRequestSchema>

export const CommandTodoCreateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the to-do.',
    jsonSchemaExamples: ['Write the tests'],
  }),
  assignee: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  insert_before: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A to-do of the ticket to insert the new to-do before. Send `insert_before` or `insert_after`, not both. Without either, the to-do goes at the end of the ticket's to-dos.",
      jsonSchemaExamples: ['124816'],
    }),
  ),
  insert_after: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A to-do of the ticket to insert the new to-do after. Send `insert_before` or `insert_after`, not both.',
      jsonSchemaExamples: ['987654'],
    }),
  ),
}).annotate({ identifier: 'CommandTodoCreateRequest' })

export type CommandTodoCreateRequest = Schema.Schema.Type<typeof CommandTodoCreateRequestSchema>

export const CommandTodoUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the to-do.',
      jsonSchemaExamples: ['Write the tests'],
    }),
  ),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The user to assign the to-do to. This can either be the string "me", an email, or the gid of a user. `null` unassigns the to-do.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  is_completed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` completes the to-do, `false` reopens it.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'CommandTodoUpdateRequest' })

export type CommandTodoUpdateRequest = Schema.Schema.Type<typeof CommandTodoUpdateRequestSchema>

export const CommandTodoResponseSchema = (() => {
  const M0 = CommandTodoCompactSchema
  const M1 = Schema.Struct({
    workspace: Schema.optionalKey(
      (() => {
        const M0 = WorkspaceCompactSchema
        const M1 = Schema.Struct({}).annotate({
          description: "The workspace the to-do belongs to, which is its ticket's workspace.",
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    ticket: Schema.optionalKey(
      (() => {
        const M0 = CommandTicketCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'The ticket the to-do belongs to. `null` when the to-do has no ticket you can see, for example because the ticket is in the trash.',
          readOnly: true,
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    assignee: Schema.optionalKey(
      (() => {
        const M0 = UserCompactSchema
        const M1 = Schema.NullOr(Schema.Struct({})).annotate({
          description: 'The user the to-do is assigned to.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    is_completed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the to-do is done.',
        jsonSchemaExamples: [false],
      }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: "The time at which the to-do was completed, or `null` if it isn't completed.",
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    delegated_coding_agents: Schema.optionalKey(
      Schema.Array(CommandCodingAgentCompactSchema).annotate({
        description:
          "[Opt In](/docs/inputoutput-options). Coding agents the to-do was delegated to, through a coding agent session that isn't archived. Each agent appears once.",
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the to-do was created.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
    modified_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time at which the to-do was last changed.',
        jsonSchemaExamples: ['2012-02-22T02:06:58.147Z'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CommandTodoResponse' })

export type CommandTodoResponse = Schema.Schema.Type<typeof CommandTodoResponseSchema>

export const FieldsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          },
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    ),
  ),
)
export const PrettyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === '' ? undefined : input),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    ),
  ),
)
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
  ),
)
export const SearchLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
  ),
)
export const OffsetParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ArchivedQueryParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const AccessRequestGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AgentPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AttachmentPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BudgetPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CustomFieldPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CustomIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CustomTypeGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CustomTypeQueryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const GoalPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const GoalRelationshipPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const JobPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MembershipPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OrganizationExportPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ProjectBriefPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProjectPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProjectQueryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProjectTemplatePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProjectMembershipPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ProjectPortfolioSettingPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const ProjectStatusPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RatePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StatusUpdatePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PortfolioPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PortfolioMembershipPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const PortfolioQueryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RuleTriggerPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SectionPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StoryPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TargetQueryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TagPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TaskPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TaskTemplatePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamQueryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamMembershipPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ReleasePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TeamspacePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CodingAgentSessionPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const LabelPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TicketPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TimePeriodPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TimeTrackingCategoryPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TimeTrackingEntryPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TimesheetApprovalStatusPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const TodoPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserQueryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserTaskListPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WebhookPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WorkspacePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WorkspaceQueryParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WorkspaceMembershipPathGidParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const AuditLogStartAtParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const AuditLogEndAtParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const AuditLogEventTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AuditLogActorTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator']),
  ),
)
export const AuditLogActorGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AuditLogResourceGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CompletedSinceParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StoryResourceSubtypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('comment_added')),
)
export const StorySortAscendingParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    )
      .pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const StoryCreatedAfterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const MemberParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MessagePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OooEntryPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AllocationPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RolePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TablePathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RecordPathGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AiStudioStartAtParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const AiStudioEndAtParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
)
export const AiStudioSeatStateParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['active', 'revoked'])),
)
export const AiStudioDivisionGidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const PersonalAccessTokenSecurityScheme = {
  type: 'http',
  description:
    'A personal access token allows access to the api for the user who created it. This should be kept a secret and be treated like a password.',
  scheme: 'bearer',
}
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'We require that applications designed to access the Asana API on behalf of multiple users implement OAuth 2.0.\nAsana supports the Authorization Code Grant flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.asana.com/-/oauth_authorize',
      tokenUrl: 'https://app.asana.com/-/oauth_token',
      refreshUrl: 'https://app.asana.com/-/oauth_token',
      scopes: {
        default:
          'Provides access to all endpoints documented in our API reference. If no scopes are requested, this scope is assumed by default.',
        openid:
          'Provides access to OpenID Connect ID tokens and the OpenID Connect user info endpoint.',
        email: 'Provides access to the user’s email through the OpenID Connect user info endpoint.',
        profile:
          'Provides access to the user’s name and profile photo through the OpenID Connect user info endpoint.',
        'attachments:read': 'View access to attachments',
        'attachments:write': 'Create and modify access to attachments',
        'attachments:delete': 'Delete access to attachments',
        'command_coding_agent_sessions:read': 'View access to Command coding agent sessions',
        'command_coding_agent_sessions:write': 'Start Command coding agent sessions',
        'command_coding_agents:read': 'View access to Command coding agents',
        'command_labels:write': 'Create access to Command labels',
        'command_labels:delete': 'Delete access to Command labels',
        'command_releases:read': 'View access to Command releases',
        'command_releases:write': 'Create and modify access to Command releases',
        'command_releases:delete': 'Delete access to Command releases',
        'command_teamspaces:read': 'View access to Command teamspaces',
        'command_teamspaces:write': 'Create and modify access to Command teamspaces',
        'command_teamspaces:delete': 'Delete access to Command teamspaces',
        'command_tickets:read': 'View access to Command tickets and their to-dos',
        'command_tickets:write': 'Create and modify access to Command tickets and their to-dos',
        'command_tickets:delete': 'Delete access to Command tickets and their to-dos',
        'custom_fields:read': 'View access to custom fields',
        'custom_fields:write': 'Create and modify access to custom fields',
        'custom_types:read': 'View access to custom types',
        'goals:read': 'View access to goals',
        'jobs:read': 'View access to jobs',
        'notifications:read': 'View access to notifications',
        'notifications:write': 'Create and modify access to notifications',
        'ooo_entries:read': 'View access to OOO entries',
        'ooo_entries:write': 'Create and modify access to OOO entries',
        'ooo_entries:delete': 'Delete access to OOO entries',
        'tasks:read': 'View access to tasks',
        'tasks:write': 'Create and modify access to tasks',
        'tasks:delete': 'Delete access to tasks',
        'task_custom_types:read': 'View access to task custom types',
        'task_templates:read': 'View access to task templates',
        'team_memberships:read': 'View access to team memberships',
        'portfolios:read': 'View access to portfolios',
        'portfolios:write': 'Create and modify access to portfolios',
        'project_templates:read': 'View access to project templates',
        'project_portfolio_settings:read': 'View access to project portfolio settings',
        'project_portfolio_settings:write':
          'Create and modify access to project portfolio settings',
        'projects:delete': 'Delete access to projects',
        'projects:read': 'View access to projects',
        'projects:write': 'Create and modify access to projects',
        'records:read': 'View access to records',
        'records:write': 'Create and modify access to records',
        'records:delete': 'Delete access to records',
        'roles:read': 'View access to roles',
        'roles:write': 'Create and modify access to roles',
        'roles:delete': 'Delete access to roles',
        'users:read': 'View access to users',
        'teams:read': 'View access to teams',
        'time_tracking_categories:read': 'View access to time tracking categories',
        'time_tracking_categories:write': 'Create and modify access to time tracking categories',
        'time_tracking_categories:delete': 'Delete access to time tracking categories',
        'time_tracking_entries:read': 'View access to time tracking entries',
        'timesheet_approval_statuses:read': 'View access to timesheet approval statuses',
        'timesheet_approval_statuses:write':
          'Create and modify access to timesheet approval statuses',
        'stories:read': 'View access to stories',
        'stories:write': 'Create and modify access to stories',
        'tables:read': 'View access to tables',
        'tables:write': 'Create and modify access to tables',
        'tables:delete': 'Delete access to tables',
        'tags:read': 'View access to tags',
        'tags:write': 'Create and modify access to tags',
        'webhooks:read': 'View access to webhooks',
        'webhooks:write': 'Create and modify access to webhooks',
        'webhooks:delete': 'Delete access to webhooks',
        'workspaces:read': 'View access to workspaces',
      },
    },
  },
}

export const GenericErrorResponseResponse = {
  description:
    'Sadly, sometimes requests to the API are not successful. Failures can occur for a wide range of reasons. In all cases, the API should return an HTTP Status Code that indicates the nature of the failure, with a response body in JSON format containing additional information. In the event of a server error the response body will contain an error phrase. These phrases are automatically generated using the [node-asana-phrase library](https://github.com/Asana/node-asana-phrase) and can be used by Asana support to quickly look up the incident that caused the server error.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const BadRequestResponse = {
  description:
    'This usually occurs because of a missing or malformed parameter. Check the documentation and the syntax of your request and try again.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const UnauthorizedResponse = {
  description:
    'A valid authentication token was not provided with the request, so the API could not associate a user with the request.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const PaymentRequiredResponse = {
  description:
    'The request was valid, but the queried object or object mutation specified in the request is above your current premium level.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const ForbiddenResponse = {
  description:
    'The authentication and request syntax was valid but the server is refusing to complete the request. This can happen if you try to read or write to objects or properties that the user does not have access to.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const NotFoundResponse = {
  description:
    'Either the request method and path supplied do not specify a known action in the API, or the object specified by the request does not exist.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const ConflictResponse = {
  description:
    'The request could not be completed because it conflicts with the current state of the target resource.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const TooManyRequestsResponse = {
  description:
    'You have exceeded one of the enforced rate limits in the API. See the [documentation on rate limiting](https://developers.asana.com/docs/#rate-limits) for more information.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const InternalServerErrorResponse = {
  description:
    'There was a problem on Asana’s end. In the event of a server error the response body should contain an error phrase. These phrases can be used by Asana support to quickly look up the incident that caused the server error. Some errors are due to server load, and will not supply an error phrase.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const BadGatewayResponse = {
  description: "There is an issue between the load balancers and Asana's API.",
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const ServiceUnavailableResponse = {
  description:
    'Either the upstream service is unavailable to the API, or the API has been intentionally shut off.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const GatewayTimeoutResponse = {
  description: 'This request took too long to complete.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
