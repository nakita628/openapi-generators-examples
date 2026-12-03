import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorModelSchema = Schema.Struct({
  fault: Schema.optionalKey(
    Schema.Struct({
      detail: Schema.optionalKey(Schema.Struct({ errorcode: Schema.optionalKey(Schema.String) })),
      faultString: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type ErrorModel = Schema.Schema.Type<typeof ErrorModelSchema>

export const DateRangeSchema = Schema.StructWithRest(
  Schema.Struct({
    end: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['end', 'start'].includes(key))),
)

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const AccurateProgrammeTimeSchema = DateRangeSchema

export type AccurateProgrammeTime = Schema.Schema.Type<typeof AccurateProgrammeTimeSchema>

export const BroadcastTimeSchema = (() => {
  const M0 = DateRangeSchema
  const M1 = Schema.Struct({
    duration: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
        ),
      ),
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

export type BroadcastTime = Schema.Schema.Type<typeof BroadcastTimeSchema>

export const AccurateTimeSchema = BroadcastTimeSchema

export type AccurateTime = Schema.Schema.Type<typeof AccurateTimeSchema>

export const ActualStartSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type ActualStart = Schema.Schema.Type<typeof ActualStartSchema>

export const AdvertisingAllowedSchema = Schema.String.check(Schema.isPattern(/[a-z0-9_]+/))

export type AdvertisingAllowed = Schema.Schema.Type<typeof AdvertisingAllowedSchema>

export const AffectedBySchema = Schema.StructWithRest(
  Schema.Struct({
    filter: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.String,
            filter: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ description: Schema.String, name: Schema.String }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['description', 'name'].includes(key)),
                  ),
                ),
              ),
            ),
            name: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['description', 'filter', 'name'].includes(key)),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['filter'].includes(key))))

export type AffectedBy = Schema.Schema.Type<typeof AffectedBySchema>

export const AlternateImagesMixinSchema = Schema.StructWithRest(
  Schema.Struct({
    alternate_images: Schema.StructWithRest(
      Schema.Struct({
        alternate_image: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                alternate_images: Schema.StructWithRest(
                  Schema.Struct({
                    alternate_image: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            href: Schema.optionalKey(Schema.String),
                            template_url: Schema.String,
                            type: Schema.optionalKey(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['href', 'template_url', 'type'].includes(key),
                            ),
                          ),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['alternate_image'].includes(key)),
                  ),
                ),
                href: Schema.optionalKey(Schema.String),
                template_url: Schema.String,
                type: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['alternate_images', 'href', 'template_url', 'type'].includes(key),
                ),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['alternate_image'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['alternate_images'].includes(key)),
  ),
)

export type AlternateImagesMixin = Schema.Schema.Type<typeof AlternateImagesMixinSchema>

export const PidSchema = Schema.String.check(Schema.isPattern(/([a-z0-9\.\-]+|.*PID.*)/))

export type Pid = Schema.Schema.Type<typeof PidSchema>

export const TitleSchema = Schema.String

export type Title = Schema.Schema.Type<typeof TitleSchema>

export const ContainersTitleSchema = Schema.String

export type ContainersTitle = Schema.Schema.Type<typeof ContainersTitleSchema>

export const PresentationTitleSchema = Schema.String

export type PresentationTitle = Schema.Schema.Type<typeof PresentationTitleSchema>

export const AncestorTitlesSchema = Schema.StructWithRest(
  Schema.Struct({
    brand: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({ pid: PidSchema, title: Schema.optionalKey(TitleSchema) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['pid', 'title'].includes(key)),
        ),
      ),
    ),
    episode: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          brand: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({ pid: PidSchema, title: Schema.optionalKey(TitleSchema) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['pid', 'title'].includes(key)),
              ),
            ),
          ),
          containers_title: Schema.optionalKey(ContainersTitleSchema),
          episode: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                containers_title: Schema.optionalKey(ContainersTitleSchema),
                pid: PidSchema,
                presentation_title: Schema.optionalKey(PresentationTitleSchema),
                title: Schema.optionalKey(TitleSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['containers_title', 'pid', 'presentation_title', 'title'].includes(key),
                ),
              ),
            ),
          ),
          pid: PidSchema,
          presentation_title: Schema.optionalKey(PresentationTitleSchema),
          series: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ pid: PidSchema, title: Schema.optionalKey(TitleSchema) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['pid', 'title'].includes(key)),
                ),
              ),
            ).check(Schema.isMaxLength(5)),
          ),
          title: Schema.optionalKey(TitleSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'brand',
              'containers_title',
              'episode',
              'pid',
              'presentation_title',
              'series',
              'title',
            ].includes(key),
          ),
        ),
      ),
    ),
    series: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({ pid: PidSchema, title: Schema.optionalKey(TitleSchema) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['pid', 'title'].includes(key)),
          ),
        ),
      ).check(Schema.isMaxLength(5)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['brand', 'episode', 'series'].includes(key)),
  ),
)

export type AncestorTitles = Schema.Schema.Type<typeof AncestorTitlesSchema>

export const ReferenceAttributesSchema = Schema.StructWithRest(
  Schema.Struct({ href: Schema.String, result_type: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'result_type'].includes(key)),
  ),
)

export type ReferenceAttributes = Schema.Schema.Type<typeof ReferenceAttributesSchema>

export const ReferenceSchema = (() => {
  const M0 = ReferenceAttributesSchema
  const M1 = Schema.Struct({
    href_deprecated: Schema.optionalKey(Schema.Boolean),
    result_type_deprecated: Schema.optionalKey(Schema.Boolean),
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

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const AncestorsSchema = ReferenceSchema

export type Ancestors = Schema.Schema.Type<typeof AncestorsSchema>

export const AncestorsTitlesSchema = Schema.StructWithRest(
  Schema.Struct({
    brand: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({ pid: PidSchema, title: Schema.optionalKey(TitleSchema) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['pid', 'title'].includes(key)),
        ),
      ),
    ),
    episode: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          brand: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({ pid: PidSchema, title: Schema.optionalKey(TitleSchema) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['pid', 'title'].includes(key)),
              ),
            ),
          ),
          containers_title: Schema.optionalKey(ContainersTitleSchema),
          episode: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                containers_title: Schema.optionalKey(ContainersTitleSchema),
                pid: PidSchema,
                presentation_title: Schema.optionalKey(PresentationTitleSchema),
                title: Schema.optionalKey(TitleSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['containers_title', 'pid', 'presentation_title', 'title'].includes(key),
                ),
              ),
            ),
          ),
          pid: PidSchema,
          presentation_title: Schema.optionalKey(PresentationTitleSchema),
          series: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ pid: PidSchema, title: Schema.optionalKey(TitleSchema) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['pid', 'title'].includes(key)),
                ),
              ),
            ).check(Schema.isMaxLength(5)),
          ),
          title: Schema.optionalKey(TitleSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'brand',
              'containers_title',
              'episode',
              'pid',
              'presentation_title',
              'series',
              'title',
            ].includes(key),
          ),
        ),
      ),
    ),
    series: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({ pid: PidSchema, title: Schema.optionalKey(TitleSchema) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['pid', 'title'].includes(key)),
          ),
        ),
      ).check(Schema.isMaxLength(5)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['brand', 'episode', 'series'].includes(key)),
  ),
)

export type AncestorsTitles = Schema.Schema.Type<typeof AncestorsTitlesSchema>

export const PidReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.String),
    pid: PidSchema,
    position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    result_type: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'pid', 'position', 'result_type'].includes(key)),
  ),
)

export type PidReference = Schema.Schema.Type<typeof PidReferenceSchema>

export const MediaProfileGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    '#text': Schema.optionalKey(Schema.String),
    context: Schema.optionalKey(Schema.String),
    pid: Schema.optionalKey(PidSchema),
    platform: Schema.optionalKey(Schema.String),
    territory: Schema.optionalKey(Schema.String),
    transport: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['#text', 'context', 'pid', 'platform', 'territory', 'transport'].includes(key),
    ),
  ),
)

export type MediaProfileGroup = Schema.Schema.Type<typeof MediaProfileGroupSchema>

export const MediaProfileGroupsSchema = Schema.StructWithRest(
  Schema.Struct({ media_profile_group: Schema.optionalKey(Schema.Array(MediaProfileGroupSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['media_profile_group'].includes(key)),
  ),
)

export type MediaProfileGroups = Schema.Schema.Type<typeof MediaProfileGroupsSchema>

export const ServiceReferenceSchema = Schema.StructWithRest(
  Schema.Struct({ href: Schema.String, result_type: Schema.String, sid: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'result_type', 'sid'].includes(key)),
  ),
)

export type ServiceReference = Schema.Schema.Type<typeof ServiceReferenceSchema>

export const AvailabilityDebugSchema = Schema.StructWithRest(
  Schema.Struct({
    availability_of: PidReferenceSchema,
    media_profile_groups: Schema.optionalKey(MediaProfileGroupsSchema),
    service: Schema.optionalKey(ServiceReferenceSchema),
    territory: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['availability_of', 'media_profile_groups', 'service', 'territory'].includes(key),
    ),
  ),
)

export type AvailabilityDebug = Schema.Schema.Type<typeof AvailabilityDebugSchema>

export const AvailabilityOfSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.String,
    pid: PidSchema,
    result_type: Schema.String,
    type: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'pid', 'result_type', 'type'].includes(key)),
  ),
)

export type AvailabilityOf = Schema.Schema.Type<typeof AvailabilityOfSchema>

export const AvailabilityTypeSchema = Schema.Literals(['ondemand', 'simulcast', 'webcast'])

export type AvailabilityType = Schema.Schema.Type<typeof AvailabilityTypeSchema>

export const MediaSetSchema = Schema.String

export type MediaSet = Schema.Schema.Type<typeof MediaSetSchema>

export const RevocationStatusSchema = Schema.String

export type RevocationStatus = Schema.Schema.Type<typeof RevocationStatusSchema>

export const ScheduledTimeSchema = Schema.StructWithRest(
  Schema.Struct({
    end: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['end', 'start'].includes(key))),
)

export type ScheduledTime = Schema.Schema.Type<typeof ScheduledTimeSchema>

export const StatusSchema = Schema.String

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const AvailabilitySchema = Schema.StructWithRest(
  Schema.Struct({
    accurate_programme_time: Schema.optionalKey(DateRangeSchema),
    actual_start: Schema.optionalKey(ActualStartSchema),
    'availability-debug': Schema.optionalKey(AvailabilityDebugSchema),
    availability_of: Schema.optionalKey(Schema.Array(AvailabilityOfSchema)),
    availability_type: AvailabilityTypeSchema,
    media_availability_time: Schema.optionalKey(DateRangeSchema),
    media_set: Schema.optionalKey(Schema.Array(MediaSetSchema)),
    revocation_status: Schema.optionalKey(RevocationStatusSchema),
    scheduled_time: Schema.optionalKey(ScheduledTimeSchema),
    status: StatusSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accurate_programme_time',
        'actual_start',
        'availability-debug',
        'availability_of',
        'availability_type',
        'media_availability_time',
        'media_set',
        'revocation_status',
        'scheduled_time',
        'status',
      ].includes(key),
    ),
  ),
)

export type Availability = Schema.Schema.Type<typeof AvailabilitySchema>

export const AvailabilityMixinSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            status: StatusSchema,
            version_types: Schema.StructWithRest(
              Schema.Struct({
                version_type: Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      end: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      id: Schema.optionalKey(Schema.String),
                      start: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      version_type: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            availability: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    status: StatusSchema,
                                    version_types: Schema.StructWithRest(
                                      Schema.Struct({
                                        version_type: Schema.Array(
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              end: Schema.optionalKey(
                                                Schema.String.check(
                                                  Schema.isPattern(
                                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                  ),
                                                ),
                                              ),
                                              id: Schema.optionalKey(Schema.String),
                                              start: Schema.optionalKey(
                                                Schema.String.check(
                                                  Schema.isPattern(
                                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                  ),
                                                ),
                                              ),
                                              version_type: Schema.Array(
                                                Schema.StructWithRest(
                                                  Schema.Struct({
                                                    end: Schema.optionalKey(
                                                      Schema.String.check(
                                                        Schema.isPattern(
                                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                        ),
                                                      ),
                                                    ),
                                                    id: Schema.optionalKey(Schema.String),
                                                    start: Schema.optionalKey(
                                                      Schema.String.check(
                                                        Schema.isPattern(
                                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                        ),
                                                      ),
                                                    ),
                                                  }),
                                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                                ).check(
                                                  Schema.makeFilter((input) =>
                                                    Object.keys(input).every((key) =>
                                                      ['end', 'id', 'start'].includes(key),
                                                    ),
                                                  ),
                                                ),
                                              ).check(Schema.isMinLength(1)),
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                ['end', 'id', 'start', 'version_type'].includes(
                                                  key,
                                                ),
                                              ),
                                            ),
                                          ),
                                        ).check(Schema.isMinLength(1)),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['version_type'].includes(key),
                                        ),
                                      ),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['status', 'version_types'].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                            ),
                            end: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            id: Schema.optionalKey(Schema.String),
                            start: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['availability', 'end', 'id', 'start'].includes(key),
                            ),
                          ),
                        ),
                      ).check(Schema.isMinLength(1)),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['end', 'id', 'start', 'version_type'].includes(key),
                      ),
                    ),
                  ),
                ).check(Schema.isMinLength(1)),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['version_type'].includes(key)),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['status', 'version_types'].includes(key)),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['availability'].includes(key))),
)

export type AvailabilityMixin = Schema.Schema.Type<typeof AvailabilityMixinSchema>

export const AvailableMediaSetsSchema = Schema.StructWithRest(
  Schema.Struct({
    media_sets: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          media_set: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                '#text': Schema.optionalKey(Schema.String),
                media_sets: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      media_set: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({ '#text': Schema.optionalKey(Schema.String) }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['#text'].includes(key)),
                          ),
                        ),
                      ).check(Schema.isMinLength(1)),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['media_set'].includes(key)),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['#text', 'media_sets'].includes(key)),
              ),
            ),
          ).check(Schema.isMinLength(1)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['media_set'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['media_sets'].includes(key))),
)

export type AvailableMediaSets = Schema.Schema.Type<typeof AvailableMediaSetsSchema>

export const AvailableVersionsMediaSetsSchema = Schema.StructWithRest(
  Schema.Struct({
    media_sets: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          media_set: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                actual_start: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                name: Schema.String,
                territories: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      media_sets: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            media_set: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  actual_start: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                  ),
                                  name: Schema.String,
                                  territories: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        territory: Schema.optionalKey(Schema.Array(Schema.String)),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['territory'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['actual_start', 'name', 'territories'].includes(key),
                                  ),
                                ),
                              ),
                            ).check(Schema.isMinLength(1)),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['media_set'].includes(key)),
                          ),
                        ),
                      ),
                      territory: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['media_sets', 'territory'].includes(key)),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['actual_start', 'name', 'territories'].includes(key),
                ),
              ),
            ),
          ).check(Schema.isMinLength(1)),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['media_set'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['media_sets'].includes(key))),
)

export type AvailableVersionsMediaSets = Schema.Schema.Type<typeof AvailableVersionsMediaSetsSchema>

export const AvailableMixinsSchema = Schema.StructWithRest(
  Schema.Struct({
    availabilities: Schema.StructWithRest(
      Schema.Struct({
        availabilities: Schema.StructWithRest(
          Schema.Struct({
            availability: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  accurate_end: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  accurate_start: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  available_versions_media_sets: AvailableVersionsMediaSetsSchema,
                  media_availability_end: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  media_availability_start: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  payment_type: Schema.optionalKey(Schema.String),
                  scheduled_end: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  scheduled_start: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  status: Schema.optionalKey(Schema.String),
                  type: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'accurate_end',
                      'accurate_start',
                      'available_versions_media_sets',
                      'media_availability_end',
                      'media_availability_start',
                      'payment_type',
                      'scheduled_end',
                      'scheduled_start',
                      'status',
                      'type',
                    ].includes(key),
                  ),
                ),
              ),
            ).check(Schema.isMinLength(1)),
            type: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['availability', 'type'].includes(key)),
          ),
        ),
        availability: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              accurate_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              accurate_start: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              available_versions_media_sets: AvailableVersionsMediaSetsSchema,
              media_availability_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              media_availability_start: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              payment_type: Schema.optionalKey(Schema.String),
              scheduled_end: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              scheduled_start: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              status: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'accurate_end',
                  'accurate_start',
                  'available_versions_media_sets',
                  'media_availability_end',
                  'media_availability_start',
                  'payment_type',
                  'scheduled_end',
                  'scheduled_start',
                  'status',
                  'type',
                ].includes(key),
              ),
            ),
          ),
        ).check(Schema.isMinLength(1)),
        type: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['availabilities', 'availability', 'type'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['availabilities'].includes(key))),
)

export type AvailableMixins = Schema.Schema.Type<typeof AvailableMixinsSchema>

export const WarningItemsSchema = Schema.StructWithRest(
  Schema.Struct({
    warning: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            '#text': Schema.optionalKey(Schema.String),
            short_description: Schema.optionalKey(Schema.String),
            warning: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    '#text': Schema.optionalKey(Schema.String),
                    short_description: Schema.optionalKey(Schema.String),
                    warning_code: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['#text', 'short_description', 'warning_code'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            warning_code: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['#text', 'short_description', 'warning', 'warning_code'].includes(key),
            ),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['warning'].includes(key))))

export type WarningItems = Schema.Schema.Type<typeof WarningItemsSchema>

export const WarningTextsSchema = Schema.StructWithRest(
  Schema.Struct({
    warning_text: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            '#text': Schema.optionalKey(Schema.String),
            length: Schema.optionalKey(Schema.String),
            warning_text: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    '#text': Schema.optionalKey(Schema.String),
                    length: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['#text', 'length'].includes(key)),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['#text', 'length', 'warning_text'].includes(key)),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['warning_text'].includes(key))),
)

export type WarningTexts = Schema.Schema.Type<typeof WarningTextsSchema>

export const GuidanceWarningsSchema = Schema.StructWithRest(
  Schema.Struct({
    warnings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          warning_items: Schema.optionalKey(WarningItemsSchema),
          warning_texts: Schema.optionalKey(WarningTextsSchema),
          warnings: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                warning_items: Schema.optionalKey(WarningItemsSchema),
                warning_texts: Schema.optionalKey(WarningTextsSchema),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['warning_items', 'warning_texts'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['warning_items', 'warning_texts', 'warnings'].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['warnings'].includes(key))))

export type GuidanceWarnings = Schema.Schema.Type<typeof GuidanceWarningsSchema>

export const AvailableVersionsElementSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            available_mixins: Schema.optionalKey(AvailableMixinsSchema),
            competition_warning: Schema.optionalKey(Schema.Boolean),
            duration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                ),
              ),
            ),
            guidance_warnings: Schema.optionalKey(GuidanceWarningsSchema),
            pid: Schema.optionalKey(PidSchema),
            types: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ type: Schema.optionalKey(Schema.Array(Schema.String)) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type'].includes(key)),
                ),
              ),
            ).check(Schema.isMinLength(1)),
            version: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    available_mixins: Schema.optionalKey(AvailableMixinsSchema),
                    competition_warning: Schema.optionalKey(Schema.Boolean),
                    duration: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                        ),
                      ),
                    ),
                    guidance_warnings: Schema.optionalKey(GuidanceWarningsSchema),
                    pid: Schema.optionalKey(PidSchema),
                    types: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({ type: Schema.optionalKey(Schema.Array(Schema.String)) }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['type'].includes(key)),
                        ),
                      ),
                    ).check(Schema.isMinLength(1)),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'available_mixins',
                        'competition_warning',
                        'duration',
                        'guidance_warnings',
                        'pid',
                        'types',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'available_mixins',
                'competition_warning',
                'duration',
                'guidance_warnings',
                'pid',
                'types',
                'version',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['version'].includes(key))))

export type AvailableVersionsElement = Schema.Schema.Type<typeof AvailableVersionsElementSchema>

export const AvailableSimulcastsSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.Number.check(Schema.isInt()),
    available_versions_element: AvailableVersionsElementSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['available', 'available_versions_element'].includes(key)),
  ),
)

export type AvailableSimulcasts = Schema.Schema.Type<typeof AvailableSimulcastsSchema>

export const AvailableVersionsSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.Number.check(Schema.isInt()),
    available_versions_element: AvailableVersionsElementSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['available', 'available_versions_element'].includes(key)),
  ),
)

export type AvailableVersions = Schema.Schema.Type<typeof AvailableVersionsSchema>

export const AvailableWebcastsSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.Number.check(Schema.isInt()),
    available_versions_element: AvailableVersionsElementSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['available', 'available_versions_element'].includes(key)),
  ),
)

export type AvailableWebcasts = Schema.Schema.Type<typeof AvailableWebcastsSchema>

export const ContributionsMixinContributorNameSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.StructWithRest(
      Schema.Struct({
        family: Schema.optionalKey(Schema.String),
        given: Schema.optionalKey(Schema.String),
        name: Schema.StructWithRest(
          Schema.Struct({
            family: Schema.optionalKey(Schema.String),
            given: Schema.optionalKey(Schema.String),
            presentation: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['family', 'given', 'presentation', 'title'].includes(key),
            ),
          ),
        ),
        presentation: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['family', 'given', 'name', 'presentation', 'title'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type ContributionsMixinContributorName = Schema.Schema.Type<
  typeof ContributionsMixinContributorNameSchema
>

export const TypeSchema = Schema.String

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const ContributionsMixinContributorSchema = Schema.StructWithRest(
  Schema.Struct({
    contributor: Schema.StructWithRest(
      Schema.Struct({
        contributions_mixin_contributor_name: Schema.optionalKey(
          ContributionsMixinContributorNameSchema,
        ),
        contributor: Schema.StructWithRest(
          Schema.Struct({
            contributions_mixin_contributor_name: Schema.optionalKey(
              ContributionsMixinContributorNameSchema,
            ),
            href: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(TypeSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['contributions_mixin_contributor_name', 'href', 'type'].includes(key),
            ),
          ),
        ),
        href: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(TypeSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['contributions_mixin_contributor_name', 'contributor', 'href', 'type'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['contributor'].includes(key))),
)

export type ContributionsMixinContributor = Schema.Schema.Type<
  typeof ContributionsMixinContributorSchema
>

export const ContributionsMixinContributionSchema = Schema.StructWithRest(
  Schema.Struct({
    contribution: Schema.StructWithRest(
      Schema.Struct({
        character_name: Schema.optionalKey(Schema.String),
        contribution: Schema.StructWithRest(
          Schema.Struct({
            character_name: Schema.optionalKey(Schema.String),
            contributions_mixin_contributor: Schema.optionalKey(
              ContributionsMixinContributorSchema,
            ),
            credit_role: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  '#text': Schema.optionalKey(Schema.String),
                  id: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['#text', 'id'].includes(key)),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['character_name', 'contributions_mixin_contributor', 'credit_role'].includes(key),
            ),
          ),
        ),
        contributions_mixin_contributor: Schema.optionalKey(ContributionsMixinContributorSchema),
        credit_role: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              '#text': Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['#text', 'id'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'character_name',
            'contribution',
            'contributions_mixin_contributor',
            'credit_role',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['contribution'].includes(key))),
)

export type ContributionsMixinContribution = Schema.Schema.Type<
  typeof ContributionsMixinContributionSchema
>

export const ContributionsMixinSchema = Schema.StructWithRest(
  Schema.Struct({
    contributions: Schema.StructWithRest(
      Schema.Struct({
        contributions: Schema.StructWithRest(
          Schema.Struct({
            contributions_mixin_contribution: Schema.optionalKey(
              Schema.Array(ContributionsMixinContributionSchema),
            ),
            href: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['contributions_mixin_contribution', 'href'].includes(key),
            ),
          ),
        ),
        contributions_mixin_contribution: Schema.optionalKey(
          Schema.Array(ContributionsMixinContributionSchema),
        ),
        href: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['contributions', 'contributions_mixin_contribution', 'href'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['contributions'].includes(key))),
)

export type ContributionsMixin = Schema.Schema.Type<typeof ContributionsMixinSchema>

export const EmbargoedSchema = Schema.Literals(['true', 'false'])

export type Embargoed = Schema.Schema.Type<typeof EmbargoedSchema>

export const ExpectedChildCountSchema = Schema.Number.check(Schema.isInt())

export type ExpectedChildCount = Schema.Schema.Type<typeof ExpectedChildCountSchema>

export const GenreSchema = Schema.StructWithRest(
  Schema.Struct({
    '#text': Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['#text', 'id', 'type'].includes(key)),
  ),
)

export type Genre = Schema.Schema.Type<typeof GenreSchema>

export const GenreGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    genres: Schema.StructWithRest(
      Schema.Struct({ genre: Schema.optionalKey(Schema.Array(GenreSchema)) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['genre'].includes(key))),
    ),
    id: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['genres', 'id', 'type'].includes(key)),
  ),
)

export type GenreGroup = Schema.Schema.Type<typeof GenreGroupSchema>

export const GenreGroupingsTypeSchema = Schema.StructWithRest(
  Schema.Struct({ genre_group: Schema.optionalKey(Schema.Array(GenreGroupSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['genre_group'].includes(key))),
)

export type GenreGroupingsType = Schema.Schema.Type<typeof GenreGroupingsTypeSchema>

export const IdentifierSchema = Schema.StructWithRest(
  Schema.Struct({
    '#text': Schema.optionalKey(Schema.String),
    authority: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['#text', 'authority', 'type'].includes(key)),
  ),
)

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const IdentifiersSchema = Schema.StructWithRest(
  Schema.Struct({ identifier: Schema.Array(IdentifierSchema).check(Schema.isMinLength(1)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['identifier'].includes(key))),
)

export type Identifiers = Schema.Schema.Type<typeof IdentifiersSchema>

export const DeprecationAttributesSchema = Schema.StructWithRest(
  Schema.Struct({
    deprecated: Schema.Boolean,
    deprecated_since: Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    replaced_by: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['deprecated', 'deprecated_since', 'replaced_by'].includes(key),
    ),
  ),
)

export type DeprecationAttributes = Schema.Schema.Type<typeof DeprecationAttributesSchema>

export const ImageLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    image: Schema.Union([
      DeprecationAttributesSchema,
      Schema.Struct({
        image: Schema.StructWithRest(
          Schema.Struct({ pid: Schema.optionalKey(PidSchema), template_url: Schema.String }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['pid', 'template_url'].includes(key)),
          ),
        ),
        pid: Schema.optionalKey(PidSchema),
        template_url: Schema.String,
      }),
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['image'].includes(key))))

export type ImageLink = Schema.Schema.Type<typeof ImageLinkSchema>

export const ImagesMixinSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.StructWithRest(
      Schema.Struct({
        image: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              href: Schema.optionalKey(Schema.String),
              images: Schema.StructWithRest(
                Schema.Struct({
                  image: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        href: Schema.optionalKey(Schema.String),
                        inherited_from: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              href: Schema.optionalKey(Schema.String),
                              result_type: Schema.optionalKey(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['href', 'result_type'].includes(key),
                              ),
                            ),
                          ),
                        ),
                        template_url: Schema.String,
                        type: Schema.optionalKey(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['href', 'inherited_from', 'template_url', 'type'].includes(key),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['image'].includes(key)),
                ),
              ),
              inherited_from: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    href: Schema.optionalKey(Schema.String),
                    result_type: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['href', 'result_type'].includes(key)),
                  ),
                ),
              ),
              template_url: Schema.String,
              type: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['href', 'images', 'inherited_from', 'template_url', 'type'].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['image'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['images'].includes(key))))

export type ImagesMixin = Schema.Schema.Type<typeof ImagesMixinSchema>

export const IsEmbeddableSchema = Schema.Boolean

export type IsEmbeddable = Schema.Schema.Type<typeof IsEmbeddableSchema>

export const MidSchema = Schema.String

export type Mid = Schema.Schema.Type<typeof MidSchema>

export const MasterBrandLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    master_brand: Schema.StructWithRest(
      Schema.Struct({
        href: Schema.String,
        master_brand: Schema.StructWithRest(
          Schema.Struct({ href: Schema.String, mid: MidSchema, result_type: Schema.String }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['href', 'mid', 'result_type'].includes(key)),
          ),
        ),
        mid: MidSchema,
        result_type: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['href', 'master_brand', 'mid', 'result_type'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['master_brand'].includes(key))),
)

export type MasterBrandLink = Schema.Schema.Type<typeof MasterBrandLinkSchema>

export const PreviousNextMixinSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_next: Schema.StructWithRest(
      Schema.Struct({
        next: Schema.optionalKey(ReferenceSchema),
        previous: Schema.optionalKey(ReferenceSchema),
        previous_next: Schema.StructWithRest(
          Schema.Struct({
            next: Schema.optionalKey(ReferenceSchema),
            previous: Schema.optionalKey(ReferenceSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['next', 'previous'].includes(key)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['next', 'previous', 'previous_next'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['previous_next'].includes(key))),
)

export type PreviousNextMixin = Schema.Schema.Type<typeof PreviousNextMixinSchema>

export const FormatSchema = Schema.StructWithRest(
  Schema.Struct({
    '#text': Schema.optionalKey(Schema.String),
    format_id: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['#text', 'format_id'].includes(key)),
  ),
)

export type Format = Schema.Schema.Type<typeof FormatSchema>

export const ProgrammeFormatsSchema = Schema.StructWithRest(
  Schema.Struct({ format: Schema.Array(FormatSchema).check(Schema.isMinLength(1)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['format'].includes(key))))

export type ProgrammeFormats = Schema.Schema.Type<typeof ProgrammeFormatsSchema>

export const ProgrammeTypeSchema = Schema.StructWithRest(Schema.Struct({ value: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))

export type ProgrammeType = Schema.Schema.Type<typeof ProgrammeTypeSchema>

export const IsExternalSchema = Schema.Boolean

export type IsExternal = Schema.Schema.Type<typeof IsExternalSchema>

export const PositionSchema = Schema.Number.check(Schema.isInt())

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const LongSchema = Schema.String

export type Long = Schema.Schema.Type<typeof LongSchema>

export const MediumSchema = Schema.String

export type Medium = Schema.Schema.Type<typeof MediumSchema>

export const ShortSchema = Schema.String

export type Short = Schema.Schema.Type<typeof ShortSchema>

export const SynopsesSchema = Schema.StructWithRest(
  Schema.Struct({
    long: Schema.optionalKey(LongSchema),
    medium: Schema.optionalKey(MediumSchema),
    short: Schema.optionalKey(ShortSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['long', 'medium', 'short'].includes(key)),
  ),
)

export type Synopses = Schema.Schema.Type<typeof SynopsesSchema>

export const UriSchema = Schema.String

export type Uri = Schema.Schema.Type<typeof UriSchema>

export const RelatedLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['end', 'start'].includes(key)),
        ),
      ),
    ),
    is_external: Schema.optionalKey(IsExternalSchema),
    pid: PidSchema,
    position: Schema.optionalKey(PositionSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(TitleSchema),
    type: Schema.optionalKey(TypeSchema),
    uri: Schema.optionalKey(UriSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'availability',
        'is_external',
        'pid',
        'position',
        'synopses',
        'title',
        'type',
        'uri',
      ].includes(key),
    ),
  ),
)

export type RelatedLink = Schema.Schema.Type<typeof RelatedLinkSchema>

export const RelatedLinksSchema = Schema.StructWithRest(
  Schema.Struct({ related_link: Schema.optionalKey(Schema.Array(RelatedLinkSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['related_link'].includes(key))),
)

export type RelatedLinks = Schema.Schema.Type<typeof RelatedLinksSchema>

export const ReleaseDateGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    release_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    ),
    release_year: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[0-9]{4}/))),
    release_year_month: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/[0-9]{4}-[0-9]{2}/)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['release_date', 'release_year', 'release_year_month'].includes(key),
    ),
  ),
)

export type ReleaseDateGroup = Schema.Schema.Type<typeof ReleaseDateGroupSchema>

export const UpdatedTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type UpdatedTime = Schema.Schema.Type<typeof UpdatedTimeSchema>

export const BrandSchema = Schema.StructWithRest(
  Schema.Struct({
    alternate_images_mixin: Schema.optionalKey(AlternateImagesMixinSchema),
    availability_mixin: Schema.optionalKey(AvailabilityMixinSchema),
    contributions_mixin: Schema.optionalKey(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    expected_child_count: Schema.optionalKey(ExpectedChildCountSchema),
    franchises: Schema.optionalKey(ReferenceSchema),
    genre_groupings: Schema.optionalKey(GenreGroupingsTypeSchema),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    image_link: Schema.optionalKey(ImageLinkSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    is_embeddable: Schema.optionalKey(IsEmbeddableSchema),
    items_for: Schema.optionalKey(ReferenceSchema),
    master_brand_link: Schema.optionalKey(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: Schema.optionalKey(PreviousNextMixinSchema),
    programme_formats: Schema.optionalKey(ProgrammeFormatsSchema),
    programme_type: Schema.optionalKey(ProgrammeTypeSchema),
    related_links: Schema.optionalKey(RelatedLinksSchema),
    release_date_group: Schema.optionalKey(ReleaseDateGroupSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Schema.optionalKey(UriSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alternate_images_mixin',
        'availability_mixin',
        'contributions_mixin',
        'embargoed',
        'expected_child_count',
        'franchises',
        'genre_groupings',
        'identifiers',
        'image_link',
        'images_mixin',
        'is_embeddable',
        'items_for',
        'master_brand_link',
        'partner',
        'pid',
        'previous_next_mixin',
        'programme_formats',
        'programme_type',
        'related_links',
        'release_date_group',
        'synopses',
        'title',
        'updated_time',
        'uri',
      ].includes(key),
    ),
  ),
)

export type Brand = Schema.Schema.Type<typeof BrandSchema>

export const IdSchema = Schema.StructWithRest(
  Schema.Struct({
    '#text': Schema.optionalKey(Schema.String),
    authority: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['#text', 'authority', 'type'].includes(key)),
  ),
)

export type Id = Schema.Schema.Type<typeof IdSchema>

export const IdsSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.Array(IdSchema).check(Schema.isMinLength(1)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type Ids = Schema.Schema.Type<typeof IdsSchema>

export const IsAudioDescribedSchema = Schema.Boolean

export type IsAudioDescribed = Schema.Schema.Type<typeof IsAudioDescribedSchema>

export const IsBlankedSchema = Schema.Boolean

export type IsBlanked = Schema.Schema.Type<typeof IsBlankedSchema>

export const IsCriticalSchema = Schema.Boolean

export type IsCritical = Schema.Schema.Type<typeof IsCriticalSchema>

export const IsRepeatSchema = Schema.Boolean

export type IsRepeat = Schema.Schema.Type<typeof IsRepeatSchema>

export const IsSimulcastSchema = Schema.Boolean

export type IsSimulcast = Schema.Schema.Type<typeof IsSimulcastSchema>

export const TxTimeSchema = Schema.StructWithRest(
  Schema.Struct({
    credits_showing: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['credits_showing', 'end', 'start'].includes(key)),
  ),
)

export type TxTime = Schema.Schema.Type<typeof TxTimeSchema>

export const BroadcastSchema = Schema.StructWithRest(
  Schema.Struct({
    ancestor_titles: Schema.optionalKey(AncestorTitlesSchema),
    ancestors_titles: Schema.optionalKey(AncestorsTitlesSchema),
    broadcast_of: Schema.optionalKey(Schema.Array(PidReferenceSchema)),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    ids: Schema.optionalKey(IdsSchema),
    image_link: Schema.optionalKey(ImageLinkSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    is_audio_described: Schema.optionalKey(IsAudioDescribedSchema),
    is_blanked: Schema.optionalKey(IsBlankedSchema),
    is_critical: Schema.optionalKey(IsCriticalSchema),
    is_repeat: Schema.optionalKey(IsRepeatSchema),
    is_simulcast: Schema.optionalKey(IsSimulcastSchema),
    partner: PidSchema,
    pid: PidSchema,
    published_time: Schema.optionalKey(BroadcastTimeSchema),
    service: Schema.optionalKey(ServiceReferenceSchema),
    tx_time: Schema.optionalKey(TxTimeSchema),
    updated_time: Schema.optionalKey(UpdatedTimeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'ancestor_titles',
        'ancestors_titles',
        'broadcast_of',
        'identifiers',
        'ids',
        'image_link',
        'images_mixin',
        'is_audio_described',
        'is_blanked',
        'is_critical',
        'is_repeat',
        'is_simulcast',
        'partner',
        'pid',
        'published_time',
        'service',
        'tx_time',
        'updated_time',
      ].includes(key),
    ),
  ),
)

export type Broadcast = Schema.Schema.Type<typeof BroadcastSchema>

export const BroadcastOfSchema = PidReferenceSchema

export type BroadcastOf = Schema.Schema.Type<typeof BroadcastOfSchema>

export const SidSchema = Schema.String.check(Schema.isPattern(/[a-z0-9A-Z_\.\-]+/))

export type Sid = Schema.Schema.Type<typeof SidSchema>

export const BroadcasterSchema = Schema.StructWithRest(
  Schema.Struct({ href: Schema.String, result_type: Schema.String, sid: SidSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'result_type', 'sid'].includes(key)),
  ),
)

export type Broadcaster = Schema.Schema.Type<typeof BroadcasterSchema>

export const CaptionSchema = Schema.String

export type Caption = Schema.Schema.Type<typeof CaptionSchema>

export const CatalogueNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
)

export type CatalogueNumber = Schema.Schema.Type<typeof CatalogueNumberSchema>

export const MusicCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 8, {
    expected: 'a string of at most 8 characters',
  }),
)

export type MusicCode = Schema.Schema.Type<typeof MusicCodeSchema>

export const OffsetInSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.String,
    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    position: Schema.optionalKey(Schema.Number),
    programme: PidSchema,
    version: PidSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['href', 'offset', 'position', 'programme', 'version'].includes(key),
    ),
  ),
)

export type OffsetIn = Schema.Schema.Type<typeof OffsetInSchema>

export const OffsetsSchema = Schema.StructWithRest(
  Schema.Struct({ offset_in: Schema.optionalKey(Schema.Array(OffsetInSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['offset_in'].includes(key))),
)

export type Offsets = Schema.Schema.Type<typeof OffsetsSchema>

export const PlayedInLinksSchema = Schema.StructWithRest(
  Schema.Struct({
    played_in: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          href: Schema.optionalKey(Schema.String),
          played_in: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                href: Schema.optionalKey(Schema.String),
                result_type: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['href', 'result_type'].includes(key)),
              ),
            ),
          ),
          result_type: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['href', 'played_in', 'result_type'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['played_in'].includes(key))),
)

export type PlayedInLinks = Schema.Schema.Type<typeof PlayedInLinksSchema>

export const PlayEventSchema = Schema.StructWithRest(
  Schema.Struct({
    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    pid: PidSchema,
    played_in_links: Schema.optionalKey(Schema.Array(PlayedInLinksSchema)),
    position: Schema.optionalKey(Schema.Number),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['offset', 'pid', 'played_in_links', 'position', 'synopses', 'title'].includes(key),
    ),
  ),
)

export type PlayEvent = Schema.Schema.Type<typeof PlayEventSchema>

export const PlayEventsSchema = Schema.StructWithRest(
  Schema.Struct({ play_event: Schema.optionalKey(Schema.Array(PlayEventSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['play_event'].includes(key))),
)

export type PlayEvents = Schema.Schema.Type<typeof PlayEventsSchema>

export const PublisherSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
)

export type Publisher = Schema.Schema.Type<typeof PublisherSchema>

export const RecordLabelSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
)

export type RecordLabel = Schema.Schema.Type<typeof RecordLabelSchema>

export const RecordingDateSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 4, {
    expected: 'a string of at least 4 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
)

export type RecordingDate = Schema.Schema.Type<typeof RecordingDateSchema>

export const ReleaseTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
)

export type ReleaseTitle = Schema.Schema.Type<typeof ReleaseTitleSchema>

export const SnippetUrlSchema = Schema.String

export type SnippetUrl = Schema.Schema.Type<typeof SnippetUrlSchema>

export const SourceMediaSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type SourceMedia = Schema.Schema.Type<typeof SourceMediaSchema>

export const TrackNumberSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 8, {
    expected: 'a string of at most 8 characters',
  }),
)

export type TrackNumber = Schema.Schema.Type<typeof TrackNumberSchema>

export const TrackSideSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 8, {
    expected: 'a string of at most 8 characters',
  }),
)

export type TrackSide = Schema.Schema.Type<typeof TrackSideSchema>

export const ItemSchema = Schema.StructWithRest(
  Schema.Struct({
    catalogue_number: Schema.optionalKey(CatalogueNumberSchema),
    contributions_mixin: Schema.optionalKey(ContributionsMixinSchema),
    duration: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    ids: Schema.optionalKey(IdsSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    item_of: Schema.optionalKey(ReferenceSchema),
    music_code: Schema.optionalKey(MusicCodeSchema),
    offsets: Schema.optionalKey(OffsetsSchema),
    partner: PidSchema,
    pid: PidSchema,
    play_events: Schema.optionalKey(PlayEventsSchema),
    publisher: Schema.optionalKey(PublisherSchema),
    record_label: Schema.optionalKey(RecordLabelSchema),
    recording_date: Schema.optionalKey(RecordingDateSchema),
    release_title: Schema.optionalKey(ReleaseTitleSchema),
    snippet_url: Schema.optionalKey(SnippetUrlSchema),
    source_media: Schema.optionalKey(SourceMediaSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(TitleSchema),
    track_number: Schema.optionalKey(TrackNumberSchema),
    track_side: Schema.optionalKey(TrackSideSchema),
    type: Schema.optionalKey(Schema.String),
    updated_time: Schema.optionalKey(UpdatedTimeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'catalogue_number',
        'contributions_mixin',
        'duration',
        'identifiers',
        'ids',
        'images_mixin',
        'item_of',
        'music_code',
        'offsets',
        'partner',
        'pid',
        'play_events',
        'publisher',
        'record_label',
        'recording_date',
        'release_title',
        'snippet_url',
        'source_media',
        'synopses',
        'title',
        'track_number',
        'track_side',
        'type',
        'updated_time',
      ].includes(key),
    ),
  ),
)

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ChapterSchema = ItemSchema

export type Chapter = Schema.Schema.Type<typeof ChapterSchema>

export const DeprecatedReferenceElementSchema = (() => {
  const M0 = ReferenceAttributesSchema
  const M1 = DeprecationAttributesSchema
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

export type DeprecatedReferenceElement = Schema.Schema.Type<typeof DeprecatedReferenceElementSchema>

export const GenreGroupsTypeSchema = (() => {
  const M0 = DeprecatedReferenceElementSchema
  const M1 = Schema.Struct({ genre_group: Schema.optionalKey(Schema.Array(GenreGroupSchema)) })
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

export type GenreGroupsType = Schema.Schema.Type<typeof GenreGroupsTypeSchema>

export const MediaTypeSchema = Schema.Literals(['Video', 'Audio'])

export type MediaType = Schema.Schema.Type<typeof MediaTypeSchema>

export const OriginalVersionDurationSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          duration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
              ),
            ),
          ),
          href: Schema.String,
          pid: PidSchema,
          version: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                duration: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                    ),
                  ),
                ),
                href: Schema.String,
                pid: PidSchema,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['duration', 'href', 'pid'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['duration', 'href', 'pid', 'version'].includes(key)),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['version'].includes(key))))

export type OriginalVersionDuration = Schema.Schema.Type<typeof OriginalVersionDurationSchema>

export const VersionAvailabilitySchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.StructWithRest(
      Schema.Struct({
        availability: Schema.StructWithRest(
          Schema.Struct({
            availability_end: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            availability_start: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            available_media_sets: AvailableMediaSetsSchema,
            status: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['availability_end', 'availability_start', 'available_media_sets', 'status'].includes(
                key,
              ),
            ),
          ),
        ),
        availability_end: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        availability_start: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        available_media_sets: AvailableMediaSetsSchema,
        status: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'availability',
            'availability_end',
            'availability_start',
            'available_media_sets',
            'status',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['availability'].includes(key))),
)

export type VersionAvailability = Schema.Schema.Type<typeof VersionAvailabilitySchema>

export const VersionAvailabilityMixinSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            availabilities: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    version_availability: Schema.Array(VersionAvailabilitySchema).check(
                      Schema.isMinLength(1),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['version_availability'].includes(key)),
                  ),
                ),
              ),
            ),
            competition_warning: Schema.optionalKey(Schema.String),
            duration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                ),
              ),
            ),
            guidance_warnings: Schema.optionalKey(GuidanceWarningsSchema),
            pid: Schema.optionalKey(PidSchema),
            types: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ type: Schema.optionalKey(Schema.Array(Schema.String)) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type'].includes(key)),
                ),
              ),
            ).check(Schema.isMinLength(1)),
            version: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    availabilities: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            version_availability: Schema.Array(VersionAvailabilitySchema).check(
                              Schema.isMinLength(1),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['version_availability'].includes(key),
                            ),
                          ),
                        ),
                      ),
                    ),
                    competition_warning: Schema.optionalKey(Schema.String),
                    duration: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                        ),
                      ),
                    ),
                    guidance_warnings: Schema.optionalKey(GuidanceWarningsSchema),
                    pid: Schema.optionalKey(PidSchema),
                    types: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({ type: Schema.optionalKey(Schema.Array(Schema.String)) }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['type'].includes(key)),
                        ),
                      ),
                    ).check(Schema.isMinLength(1)),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'availabilities',
                        'competition_warning',
                        'duration',
                        'guidance_warnings',
                        'pid',
                        'types',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'availabilities',
                'competition_warning',
                'duration',
                'guidance_warnings',
                'pid',
                'types',
                'version',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['version'].includes(key))))

export type VersionAvailabilityMixin = Schema.Schema.Type<typeof VersionAvailabilityMixinSchema>

export const VersionsSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.Number.check(Schema.isInt()),
    version_availability_mixin: VersionAvailabilityMixinSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['available', 'version_availability_mixin'].includes(key)),
  ),
)

export type Versions = Schema.Schema.Type<typeof VersionsSchema>

export const VersionsMixinSchema = Schema.StructWithRest(
  Schema.Struct({
    available_simulcasts: Schema.optionalKey(AvailableSimulcastsSchema),
    available_versions: Schema.optionalKey(AvailableVersionsSchema),
    available_webcasts: Schema.optionalKey(AvailableWebcastsSchema),
    versions: Schema.optionalKey(Schema.Array(VersionsSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['available_simulcasts', 'available_versions', 'available_webcasts', 'versions'].includes(
        key,
      ),
    ),
  ),
)

export type VersionsMixin = Schema.Schema.Type<typeof VersionsMixinSchema>

export const ClipSchema = Schema.StructWithRest(
  Schema.Struct({
    advertising_allowed: AdvertisingAllowedSchema,
    alternate_images_mixin: Schema.optionalKey(AlternateImagesMixinSchema),
    ancestor_titles: Schema.optionalKey(AncestorTitlesSchema),
    ancestors: Schema.optionalKey(ReferenceSchema),
    ancestors_titles: Schema.optionalKey(AncestorsTitlesSchema),
    availability_mixin: Schema.optionalKey(AvailabilityMixinSchema),
    caption: Schema.optionalKey(CaptionSchema),
    clip_of: Schema.optionalKey(PidReferenceSchema),
    contributions_mixin: Schema.optionalKey(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    genre_groupings: Schema.optionalKey(GenreGroupingsTypeSchema),
    genre_groups: Schema.optionalKey(GenreGroupsTypeSchema),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    image_link: Schema.optionalKey(ImageLinkSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    is_embeddable: Schema.optionalKey(IsEmbeddableSchema),
    items_for: Schema.optionalKey(ReferenceSchema),
    master_brand_link: Schema.optionalKey(MasterBrandLinkSchema),
    media_type: Schema.optionalKey(MediaTypeSchema),
    original_version_duration: Schema.optionalKey(OriginalVersionDurationSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: Schema.optionalKey(PreviousNextMixinSchema),
    programme_formats: Schema.optionalKey(ProgrammeFormatsSchema),
    related_links: Schema.optionalKey(RelatedLinksSchema),
    release_date_group: Schema.optionalKey(ReleaseDateGroupSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Schema.optionalKey(UriSchema),
    versions_mixin: Schema.optionalKey(VersionsMixinSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'advertising_allowed',
        'alternate_images_mixin',
        'ancestor_titles',
        'ancestors',
        'ancestors_titles',
        'availability_mixin',
        'caption',
        'clip_of',
        'contributions_mixin',
        'embargoed',
        'genre_groupings',
        'genre_groups',
        'identifiers',
        'image_link',
        'images_mixin',
        'is_embeddable',
        'items_for',
        'master_brand_link',
        'media_type',
        'original_version_duration',
        'partner',
        'pid',
        'previous_next_mixin',
        'programme_formats',
        'related_links',
        'release_date_group',
        'synopses',
        'title',
        'updated_time',
        'uri',
        'versions_mixin',
      ].includes(key),
    ),
  ),
)

export type Clip = Schema.Schema.Type<typeof ClipSchema>

export const ClipOfSchema = PidReferenceSchema

export type ClipOf = Schema.Schema.Type<typeof ClipOfSchema>

export const CodeSchema = Schema.String

export type Code = Schema.Schema.Type<typeof CodeSchema>

export const ForProgrammeSchema = Schema.StructWithRest(
  Schema.Struct({ href: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['href'].includes(key))))

export type ForProgramme = Schema.Schema.Type<typeof ForProgrammeSchema>

export const ForProgrammesSchema = Schema.StructWithRest(
  Schema.Struct({ for_programme: Schema.optionalKey(Schema.Array(ForProgrammeSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['for_programme'].includes(key))),
)

export type ForProgrammes = Schema.Schema.Type<typeof ForProgrammesSchema>

export const ScheduledSchema = Schema.StructWithRest(
  Schema.Struct({
    end: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    start: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['end', 'start'].includes(key))),
)

export type Scheduled = Schema.Schema.Type<typeof ScheduledSchema>

export const UrlKeySchema = Schema.String

export type UrlKey = Schema.Schema.Type<typeof UrlKeySchema>

export const GroupBodySchema = Schema.StructWithRest(
  Schema.Struct({
    alternate_images_mixin: Schema.optionalKey(AlternateImagesMixinSchema),
    embargoed: EmbargoedSchema,
    for_programmes: Schema.optionalKey(ForProgrammesSchema),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    ids: Schema.optionalKey(IdsSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    master_brand_link: Schema.optionalKey(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    related_links: Schema.optionalKey(RelatedLinksSchema),
    scheduled: Schema.optionalKey(ScheduledSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(TitleSchema),
    updated_time: UpdatedTimeSchema,
    url_key: Schema.optionalKey(UrlKeySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alternate_images_mixin',
        'embargoed',
        'for_programmes',
        'identifiers',
        'ids',
        'images_mixin',
        'master_brand_link',
        'partner',
        'pid',
        'related_links',
        'scheduled',
        'synopses',
        'title',
        'updated_time',
        'url_key',
      ].includes(key),
    ),
  ),
)

export type GroupBody = Schema.Schema.Type<typeof GroupBodySchema>

export const CollectionSchema = GroupBodySchema

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CompetitionWarningSchema = Schema.Boolean

export type CompetitionWarning = Schema.Schema.Type<typeof CompetitionWarningSchema>

export const ContextSchema = Schema.StructWithRest(
  Schema.Struct({
    cascades_to_descendants: Schema.optionalKey(Schema.Boolean),
    href: Schema.optionalKey(Schema.String),
    pid: PidSchema,
    result_type: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cascades_to_descendants', 'href', 'pid', 'result_type'].includes(key),
    ),
  ),
)

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const ContributorNameSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.StructWithRest(
      Schema.Struct({
        family: Schema.optionalKey(Schema.String),
        given: Schema.optionalKey(Schema.String),
        lang: Schema.optionalKey(Schema.String),
        name: Schema.StructWithRest(
          Schema.Struct({
            family: Schema.optionalKey(Schema.String),
            given: Schema.optionalKey(Schema.String),
            lang: Schema.optionalKey(Schema.String),
            presentation: Schema.optionalKey(Schema.String),
            title: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['family', 'given', 'lang', 'presentation', 'title'].includes(key),
            ),
          ),
        ),
        presentation: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['family', 'given', 'lang', 'name', 'presentation', 'title'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type ContributorName = Schema.Schema.Type<typeof ContributorNameSchema>

export const ContributorToSchema = Schema.StructWithRest(
  Schema.Struct({ href: Schema.String, result_type: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'result_type'].includes(key)),
  ),
)

export type ContributorTo = Schema.Schema.Type<typeof ContributorToSchema>

export const DisambiguationSchema = Schema.String

export type Disambiguation = Schema.Schema.Type<typeof DisambiguationSchema>

export const ContributorSchema = Schema.StructWithRest(
  Schema.Struct({
    contributor_name: Schema.optionalKey(ContributorNameSchema),
    contributor_to: Schema.optionalKey(Schema.Array(ContributorToSchema)),
    disambiguation: Schema.optionalKey(DisambiguationSchema),
    href: Schema.optionalKey(Schema.String),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    ids: Schema.optionalKey(IdsSchema),
    partner: PidSchema,
    pid: PidSchema,
    type: Schema.optionalKey(TypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'contributor_name',
        'contributor_to',
        'disambiguation',
        'href',
        'identifiers',
        'ids',
        'partner',
        'pid',
        'type',
      ].includes(key),
    ),
  ),
)

export type Contributor = Schema.Schema.Type<typeof ContributorSchema>

export const CreditsTimeSchema = Schema.StructWithRest(
  Schema.Struct({
    squeeze_end: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    squeeze_start: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['squeeze_end', 'squeeze_start'].includes(key)),
  ),
)

export type CreditsTime = Schema.Schema.Type<typeof CreditsTimeSchema>

export const DatumSchema = Schema.String

export type Datum = Schema.Schema.Type<typeof DatumSchema>

export const DataSchema = Schema.StructWithRest(
  Schema.Struct({ datum: Schema.optionalKey(DatumSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['datum'].includes(key))))

export type Data = Schema.Schema.Type<typeof DataSchema>

export const DateRange2Schema = DateRangeSchema

export type DateRange2 = Schema.Schema.Type<typeof DateRange2Schema>

export const DependencyOnSchema = Schema.StructWithRest(
  Schema.Struct({
    filter: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['filter', 'value'].includes(key)),
  ),
)

export type DependencyOn = Schema.Schema.Type<typeof DependencyOnSchema>

export const DeprecatedSchema = Schema.StructWithRest(
  Schema.Struct({
    deprecated_since: Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    name: Schema.String,
    replaced_by: Schema.optionalKey(Schema.String),
    replacement_type: Schema.optionalKey(Schema.String),
    type: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['deprecated_since', 'name', 'replaced_by', 'replacement_type', 'type'].includes(key),
    ),
  ),
)

export type Deprecated = Schema.Schema.Type<typeof DeprecatedSchema>

export const DeprecationsSchema = Schema.StructWithRest(
  Schema.Struct({ deprecated: Schema.optionalKey(Schema.Array(DeprecatedSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['deprecated'].includes(key))),
)

export type Deprecations = Schema.Schema.Type<typeof DeprecationsSchema>

export const DescriptionSchema = Schema.String

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const DimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['height', 'width'].includes(key)),
  ),
)

export type Dimensions = Schema.Schema.Type<typeof DimensionsSchema>

export const EndSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type End = Schema.Schema.Type<typeof EndSchema>

export const EndTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EndTime = Schema.Schema.Type<typeof EndTimeSchema>

export const HasGuidanceSchema = Schema.Boolean

export type HasGuidance = Schema.Schema.Type<typeof HasGuidanceSchema>

export const IsStackedSchema = Schema.Boolean

export type IsStacked = Schema.Schema.Type<typeof IsStackedSchema>

export const EpisodeSchema = Schema.StructWithRest(
  Schema.Struct({
    advertising_allowed: AdvertisingAllowedSchema,
    alternate_images_mixin: Schema.optionalKey(AlternateImagesMixinSchema),
    ancestor_titles: Schema.optionalKey(AncestorTitlesSchema),
    ancestors: Schema.optionalKey(ReferenceSchema),
    ancestors_titles: Schema.optionalKey(AncestorsTitlesSchema),
    availability_mixin: Schema.optionalKey(AvailabilityMixinSchema),
    contributions_mixin: Schema.optionalKey(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    episode_of: Schema.optionalKey(PidReferenceSchema),
    genre_groupings: Schema.optionalKey(GenreGroupingsTypeSchema),
    genre_groups: Schema.optionalKey(GenreGroupsTypeSchema),
    has_guidance: Schema.optionalKey(HasGuidanceSchema),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    image_link: Schema.optionalKey(ImageLinkSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    is_embeddable: Schema.optionalKey(IsEmbeddableSchema),
    is_stacked: Schema.optionalKey(IsStackedSchema),
    items_for: Schema.optionalKey(ReferenceSchema),
    master_brand_link: Schema.optionalKey(MasterBrandLinkSchema),
    media_type: Schema.optionalKey(MediaTypeSchema),
    original_version_duration: Schema.optionalKey(OriginalVersionDurationSchema),
    partner: PidSchema,
    pid: PidSchema,
    presentation_title: Schema.optionalKey(PresentationTitleSchema),
    previous_next_mixin: Schema.optionalKey(PreviousNextMixinSchema),
    programme_formats: Schema.optionalKey(ProgrammeFormatsSchema),
    programme_type: Schema.optionalKey(ProgrammeTypeSchema),
    related_links: Schema.optionalKey(RelatedLinksSchema),
    release_date_group: Schema.optionalKey(ReleaseDateGroupSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Schema.optionalKey(UriSchema),
    versions_mixin: Schema.optionalKey(VersionsMixinSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'advertising_allowed',
        'alternate_images_mixin',
        'ancestor_titles',
        'ancestors',
        'ancestors_titles',
        'availability_mixin',
        'contributions_mixin',
        'embargoed',
        'episode_of',
        'genre_groupings',
        'genre_groups',
        'has_guidance',
        'identifiers',
        'image_link',
        'images_mixin',
        'is_embeddable',
        'is_stacked',
        'items_for',
        'master_brand_link',
        'media_type',
        'original_version_duration',
        'partner',
        'pid',
        'presentation_title',
        'previous_next_mixin',
        'programme_formats',
        'programme_type',
        'related_links',
        'release_date_group',
        'synopses',
        'title',
        'updated_time',
        'uri',
        'versions_mixin',
      ].includes(key),
    ),
  ),
)

export type Episode = Schema.Schema.Type<typeof EpisodeSchema>

export const EpisodeOfSchema = PidReferenceSchema

export type EpisodeOf = Schema.Schema.Type<typeof EpisodeOfSchema>

export const ErrorNameSchema = Schema.String

export type ErrorName = Schema.Schema.Type<typeof ErrorNameSchema>

export const ExprSchema = Schema.String

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const FormatStringSchema = Schema.String

export type FormatString = Schema.Schema.Type<typeof FormatStringSchema>

export const MessageSchema = Schema.String

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const RetryableSchema = Schema.Boolean

export type Retryable = Schema.Schema.Type<typeof RetryableSchema>

export const XqueryVersionSchema = Schema.Literals(['1.0-ml', '0.9-ml', '1.0', 'XSLT']).annotate({
  description: 'The XQuery language version.',
})

export type XqueryVersion = Schema.Schema.Type<typeof XqueryVersionSchema>

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    code: CodeSchema,
    data: DataSchema,
    'error-name': ErrorNameSchema,
    expr: ExprSchema,
    'format-string': FormatStringSchema,
    message: MessageSchema,
    retryable: RetryableSchema,
    'xquery-version': XqueryVersionSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'code',
        'data',
        'error-name',
        'expr',
        'format-string',
        'message',
        'retryable',
        'xquery-version',
      ].includes(key),
    ),
  ),
)

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorsSchema = Schema.StructWithRest(
  Schema.Struct({ error: Schema.optionalKey(ErrorSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['error'].includes(key))))

export type Errors = Schema.Schema.Type<typeof ErrorsSchema>

export const ReleaseStatusTypeSchema = Schema.Literals(['alpha', 'beta', 'supported', 'deprecated'])

export type ReleaseStatusType = Schema.Schema.Type<typeof ReleaseStatusTypeSchema>

export const OptionSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.optionalKey(Schema.String),
    release_status: Schema.optionalKey(ReleaseStatusTypeSchema),
    title: Schema.String,
    value: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'release_status', 'title', 'value'].includes(key)),
  ),
)

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const ProhibitsSchema = Schema.StructWithRest(
  Schema.Struct({
    filter: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
        ),
      ),
    ),
    mixin: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            filter: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['name'].includes(key)),
                  ),
                ),
              ),
            ),
            mixin: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['name'].includes(key)),
                  ),
                ),
              ),
            ),
            name: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['filter', 'mixin', 'name'].includes(key)),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['filter', 'mixin'].includes(key)),
  ),
)

export type Prohibits = Schema.Schema.Type<typeof ProhibitsSchema>

export const FilterSchema = Schema.StructWithRest(
  Schema.Struct({
    default: Schema.optionalKey(Schema.String),
    depends_on: Schema.optionalKey(Schema.String),
    deprecated: Schema.optionalKey(Schema.Boolean),
    deprecated_since: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    ),
    guaranteed_until: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    ),
    max_value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    min_value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    multiple_values: Schema.optionalKey(Schema.Boolean),
    name: Schema.String,
    option: Schema.optionalKey(Schema.Array(OptionSchema)),
    prefer: Schema.optionalKey(Schema.String),
    prohibits: Schema.optionalKey(Schema.Array(ProhibitsSchema)),
    release_status: Schema.optionalKey(ReleaseStatusTypeSchema),
    replaced_by: Schema.optionalKey(Schema.String),
    required: Schema.optionalKey(Schema.Boolean),
    title: Schema.String,
    type: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'default',
        'depends_on',
        'deprecated',
        'deprecated_since',
        'guaranteed_until',
        'max_value',
        'min_value',
        'multiple_values',
        'name',
        'option',
        'prefer',
        'prohibits',
        'release_status',
        'replaced_by',
        'required',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const UnstableFiltersSchema = Schema.StructWithRest(
  Schema.Struct({ filter: Schema.optionalKey(Schema.Array(FilterSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['filter'].includes(key))))

export type UnstableFilters = Schema.Schema.Type<typeof UnstableFiltersSchema>

export const FiltersSchema = Schema.StructWithRest(
  Schema.Struct({
    filter: Schema.optionalKey(Schema.Array(FilterSchema)),
    unstable_filters: Schema.optionalKey(UnstableFiltersSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['filter', 'unstable_filters'].includes(key)),
  ),
)

export type Filters = Schema.Schema.Type<typeof FiltersSchema>

export const MixinSchema = Schema.StructWithRest(
  Schema.Struct({
    affected_by: Schema.optionalKey(Schema.Array(AffectedBySchema)),
    dependency_on: Schema.optionalKey(Schema.Array(DependencyOnSchema)),
    depends_on: Schema.optionalKey(Schema.String),
    deprecated: Schema.optionalKey(Schema.Boolean),
    deprecated_since: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    ),
    guaranteed_until: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    ),
    href: Schema.optionalKey(Schema.String),
    name: Schema.String,
    prohibits: Schema.optionalKey(Schema.Array(ProhibitsSchema)),
    release_status: Schema.optionalKey(ReleaseStatusTypeSchema),
    replaced_by: Schema.optionalKey(Schema.String),
    title: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'affected_by',
        'dependency_on',
        'depends_on',
        'deprecated',
        'deprecated_since',
        'guaranteed_until',
        'href',
        'name',
        'prohibits',
        'release_status',
        'replaced_by',
        'title',
      ].includes(key),
    ),
  ),
)

export type Mixin = Schema.Schema.Type<typeof MixinSchema>

export const UnstableMixinsSchema = Schema.StructWithRest(
  Schema.Struct({ mixin: Schema.optionalKey(Schema.Array(MixinSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['mixin'].includes(key))))

export type UnstableMixins = Schema.Schema.Type<typeof UnstableMixinsSchema>

export const MixinsSchema = Schema.StructWithRest(
  Schema.Struct({
    mixin: Schema.optionalKey(Schema.Array(MixinSchema)),
    unstable_mixins: Schema.optionalKey(UnstableMixinsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['mixin', 'unstable_mixins'].includes(key)),
  ),
)

export type Mixins = Schema.Schema.Type<typeof MixinsSchema>

export const SortDirectionSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.String,
    is_default: Schema.String,
    name: Schema.String,
    value: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['href', 'is_default', 'name', 'value'].includes(key)),
  ),
)

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const SortSchema = Schema.StructWithRest(
  Schema.Struct({
    deprecated: Schema.optionalKey(Schema.Boolean),
    deprecated_since: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    ),
    guaranteed_until: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/)),
    ),
    is_default: Schema.optionalKey(Schema.String),
    name: Schema.String,
    release_status: Schema.optionalKey(ReleaseStatusTypeSchema),
    replaced_by: Schema.optionalKey(Schema.String),
    sort_direction: Schema.optionalKey(Schema.Array(SortDirectionSchema)),
    title: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'deprecated',
        'deprecated_since',
        'guaranteed_until',
        'is_default',
        'name',
        'release_status',
        'replaced_by',
        'sort_direction',
        'title',
      ].includes(key),
    ),
  ),
)

export type Sort = Schema.Schema.Type<typeof SortSchema>

export const UnstableSortsSchema = Schema.StructWithRest(
  Schema.Struct({ sort: Schema.optionalKey(Schema.Array(SortSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['sort'].includes(key))))

export type UnstableSorts = Schema.Schema.Type<typeof UnstableSortsSchema>

export const SortsSchema = Schema.StructWithRest(
  Schema.Struct({
    sort: Schema.optionalKey(Schema.Array(SortSchema)),
    unstable_sorts: Schema.optionalKey(UnstableSortsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['sort', 'unstable_sorts'].includes(key)),
  ),
)

export type Sorts = Schema.Schema.Type<typeof SortsSchema>

export const FeedSchema = Schema.StructWithRest(
  Schema.Struct({
    deprecations: Schema.optionalKey(DeprecationsSchema),
    filters: Schema.optionalKey(FiltersSchema),
    href: Schema.String,
    mixins: Schema.optionalKey(MixinsSchema),
    name: Schema.String,
    rel: Schema.String,
    release_status: Schema.optionalKey(ReleaseStatusTypeSchema),
    sorts: Schema.optionalKey(SortsSchema),
    title: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'deprecations',
        'filters',
        'href',
        'mixins',
        'name',
        'rel',
        'release_status',
        'sorts',
        'title',
      ].includes(key),
    ),
  ),
)

export type Feed = Schema.Schema.Type<typeof FeedSchema>

export const FeedsSchema = Schema.StructWithRest(
  Schema.Struct({
    deployment_root: Schema.optionalKey(Schema.String),
    deprecations: Schema.optionalKey(DeprecationsSchema),
    feed: Schema.optionalKey(Schema.Array(FeedSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['deployment_root', 'deprecations', 'feed'].includes(key)),
  ),
)

export type Feeds = Schema.Schema.Type<typeof FeedsSchema>

export const FocusPointSchema = Schema.StructWithRest(
  Schema.Struct({
    x: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    y: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['x', 'y'].includes(key))))

export type FocusPoint = Schema.Schema.Type<typeof FocusPointSchema>

export const FranchiseSchema = GroupBodySchema

export type Franchise = Schema.Schema.Type<typeof FranchiseSchema>

export const FranchisesSchema = ReferenceSchema

export type Franchises = Schema.Schema.Type<typeof FranchisesSchema>

export const GallerySchema = GroupBodySchema

export type Gallery = Schema.Schema.Type<typeof GallerySchema>

export const GenreGroupingsSchema = GenreGroupingsTypeSchema

export type GenreGroupings = Schema.Schema.Type<typeof GenreGroupingsSchema>

export const GenreGroupsSchema = GenreGroupsTypeSchema

export type GenreGroups = Schema.Schema.Type<typeof GenreGroupsSchema>

export const HighlightSchema = ItemSchema

export type Highlight = Schema.Schema.Type<typeof HighlightSchema>

export const SizeSchema = Schema.StructWithRest(
  Schema.Struct({ units: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['units'].includes(key))))

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const SourceAssetSchema = Schema.StructWithRest(
  Schema.Struct({
    dimensions: Schema.optionalKey(DimensionsSchema),
    focus_point: Schema.optionalKey(FocusPointSchema),
    mime_type: Schema.optionalKey(Schema.String),
    size: Schema.optionalKey(SizeSchema),
    uri: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['dimensions', 'focus_point', 'mime_type', 'size', 'uri'].includes(key),
    ),
  ),
)

export type SourceAsset = Schema.Schema.Type<typeof SourceAssetSchema>

export const ImageSchema = Schema.StructWithRest(
  Schema.Struct({
    author: Schema.optionalKey(Schema.String),
    embargoed: EmbargoedSchema,
    identifiers: Schema.optionalKey(IdentifiersSchema),
    partner: PidSchema,
    pid: PidSchema,
    shoot_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    source_asset: Schema.optionalKey(SourceAssetSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    template_url: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(TitleSchema),
    type: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'author',
        'embargoed',
        'identifiers',
        'partner',
        'pid',
        'shoot_date',
        'source_asset',
        'synopses',
        'template_url',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const IsConcreteSchema = Schema.Boolean

export type IsConcrete = Schema.Schema.Type<typeof IsConcreteSchema>

export const IsDownloadableSchema = Schema.Boolean

export type IsDownloadable = Schema.Schema.Type<typeof IsDownloadableSchema>

export const IsSignedSchema = Schema.Boolean

export type IsSigned = Schema.Schema.Type<typeof IsSignedSchema>

export const IsStreamableSchema = Schema.Boolean

export type IsStreamable = Schema.Schema.Type<typeof IsStreamableSchema>

export const ItemOfSchema = ReferenceSchema

export type ItemOf = Schema.Schema.Type<typeof ItemOfSchema>

export const ItemsForSchema = ReferenceSchema

export type ItemsFor = Schema.Schema.Type<typeof ItemsForSchema>

export const NameSchema = Schema.String

export type Name = Schema.Schema.Type<typeof NameSchema>

export const MasterBrandSchema = Schema.StructWithRest(
  Schema.Struct({
    colour: Schema.optionalKey(Schema.String),
    competition_warning: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({ href: Schema.String, pid: PidSchema }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['href', 'pid'].includes(key)),
        ),
      ),
    ),
    ident: Schema.optionalKey(Schema.String),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    image_link: Schema.optionalKey(ImageLinkSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    master_brand_date_range: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['end', 'start'].includes(key)),
        ),
      ),
    ),
    mid: MidSchema,
    name: Schema.optionalKey(NameSchema),
    partner: PidSchema,
    position: Schema.optionalKey(PositionSchema),
    synopses: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          long: Schema.optionalKey(LongSchema),
          medium: Schema.optionalKey(MediumSchema),
          short: Schema.optionalKey(ShortSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['long', 'medium', 'short'].includes(key)),
        ),
      ),
    ),
    title: Schema.optionalKey(TitleSchema),
    url_key: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'colour',
        'competition_warning',
        'ident',
        'identifiers',
        'image_link',
        'images_mixin',
        'master_brand_date_range',
        'mid',
        'name',
        'partner',
        'position',
        'synopses',
        'title',
        'url_key',
      ].includes(key),
    ),
  ),
)

export type MasterBrand = Schema.Schema.Type<typeof MasterBrandSchema>

export const MediaAvailabilityTimeSchema = DateRangeSchema

export type MediaAvailabilityTime = Schema.Schema.Type<typeof MediaAvailabilityTimeSchema>

export const MusicSchema = ItemSchema

export type Music = Schema.Schema.Type<typeof MusicSchema>

export const NextSchema = Schema.StructWithRest(Schema.Struct({ href: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['href'].includes(key))))

export type Next = Schema.Schema.Type<typeof NextSchema>

export const PreviousSchema = Schema.StructWithRest(Schema.Struct({ href: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['href'].includes(key))))

export type Previous = Schema.Schema.Type<typeof PreviousSchema>

export const PaginationSchema = Schema.StructWithRest(
  Schema.Struct({
    next: Schema.optionalKey(NextSchema),
    previous: Schema.optionalKey(PreviousSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['next', 'previous'].includes(key)),
  ),
)

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const PrioritySchema = Schema.Number.check(Schema.isInt())

export type Priority = Schema.Schema.Type<typeof PrioritySchema>

export const PromotedBySchema = Schema.String

export type PromotedBy = Schema.Schema.Type<typeof PromotedBySchema>

export const PromotedForSchema = Schema.String

export type PromotedFor = Schema.Schema.Type<typeof PromotedForSchema>

export const StartTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartTime = Schema.Schema.Type<typeof StartTimeSchema>

export const UrlSchema = Schema.String

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const PromotionSchema = Schema.StructWithRest(
  Schema.Struct({
    context: Schema.optionalKey(ContextSchema),
    end_time: Schema.optionalKey(EndTimeSchema),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    partner: PidSchema,
    pid: PidSchema,
    priority: Schema.optionalKey(PrioritySchema),
    promoted_by: Schema.optionalKey(PromotedBySchema),
    promoted_for: Schema.optionalKey(PromotedForSchema),
    promotion_of: Schema.optionalKey(PidReferenceSchema),
    related_links: Schema.optionalKey(RelatedLinksSchema),
    start_time: Schema.optionalKey(StartTimeSchema),
    status: Schema.optionalKey(StatusSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Schema.optionalKey(UriSchema),
    url: Schema.optionalKey(UrlSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'context',
        'end_time',
        'identifiers',
        'partner',
        'pid',
        'priority',
        'promoted_by',
        'promoted_for',
        'promotion_of',
        'related_links',
        'start_time',
        'status',
        'synopses',
        'title',
        'updated_time',
        'uri',
        'url',
      ].includes(key),
    ),
  ),
)

export type Promotion = Schema.Schema.Type<typeof PromotionSchema>

export const SeriesSchema = Schema.StructWithRest(
  Schema.Struct({
    alternate_images_mixin: Schema.optionalKey(AlternateImagesMixinSchema),
    ancestor_titles: Schema.optionalKey(AncestorTitlesSchema),
    ancestors: Schema.optionalKey(ReferenceSchema),
    ancestors_titles: Schema.optionalKey(AncestorsTitlesSchema),
    availability_mixin: Schema.optionalKey(AvailabilityMixinSchema),
    contributions_mixin: Schema.optionalKey(ContributionsMixinSchema),
    embargoed: EmbargoedSchema,
    expected_child_count: Schema.optionalKey(ExpectedChildCountSchema),
    genre_groupings: Schema.optionalKey(GenreGroupingsTypeSchema),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    image_link: Schema.optionalKey(ImageLinkSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    is_embeddable: Schema.optionalKey(IsEmbeddableSchema),
    items_for: Schema.optionalKey(ReferenceSchema),
    master_brand_link: Schema.optionalKey(MasterBrandLinkSchema),
    partner: PidSchema,
    pid: PidSchema,
    previous_next_mixin: Schema.optionalKey(PreviousNextMixinSchema),
    programme_formats: Schema.optionalKey(ProgrammeFormatsSchema),
    programme_type: Schema.optionalKey(ProgrammeTypeSchema),
    related_links: Schema.optionalKey(RelatedLinksSchema),
    release_date_group: Schema.optionalKey(ReleaseDateGroupSchema),
    series_of: Schema.optionalKey(PidReferenceSchema),
    synopses: Schema.optionalKey(SynopsesSchema),
    title: Schema.optionalKey(TitleSchema),
    updated_time: UpdatedTimeSchema,
    uri: Schema.optionalKey(UriSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alternate_images_mixin',
        'ancestor_titles',
        'ancestors',
        'ancestors_titles',
        'availability_mixin',
        'contributions_mixin',
        'embargoed',
        'expected_child_count',
        'genre_groupings',
        'identifiers',
        'image_link',
        'images_mixin',
        'is_embeddable',
        'items_for',
        'master_brand_link',
        'partner',
        'pid',
        'previous_next_mixin',
        'programme_formats',
        'programme_type',
        'related_links',
        'release_date_group',
        'series_of',
        'synopses',
        'title',
        'updated_time',
        'uri',
      ].includes(key),
    ),
  ),
)

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const RegionSchema = Schema.String

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const ServiceSchema = Schema.StructWithRest(
  Schema.Struct({
    date_range: Schema.optionalKey(DateRangeSchema),
    description: Schema.optionalKey(DescriptionSchema),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    ids: Schema.optionalKey(IdsSchema),
    is_concrete: Schema.optionalKey(IsConcreteSchema),
    is_downloadable: Schema.optionalKey(IsDownloadableSchema),
    is_streamable: Schema.optionalKey(IsStreamableSchema),
    master_brand_link: Schema.optionalKey(MasterBrandLinkSchema),
    media_type: Schema.optionalKey(MediaTypeSchema),
    name: Schema.optionalKey(NameSchema),
    partner: PidSchema,
    region: Schema.optionalKey(RegionSchema),
    sid: SidSchema,
    type: Schema.optionalKey(TypeSchema),
    updated_time: Schema.optionalKey(UpdatedTimeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'date_range',
        'description',
        'identifiers',
        'ids',
        'is_concrete',
        'is_downloadable',
        'is_streamable',
        'master_brand_link',
        'media_type',
        'name',
        'partner',
        'region',
        'sid',
        'type',
        'updated_time',
      ].includes(key),
    ),
  ),
)

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const TypesWithIdSchema = Schema.StructWithRest(
  Schema.Struct({
    types: Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              types: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({ id: Schema.optionalKey(Schema.String) }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['id'].includes(key)),
                      ),
                    ),
                  ).check(Schema.isMinLength(1)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'types'].includes(key)),
            ),
          ),
        ).check(Schema.isMinLength(1)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['types'].includes(key))))

export type TypesWithId = Schema.Schema.Type<typeof TypesWithIdSchema>

export const VersionTypesWithIdSchema = Schema.StructWithRest(
  Schema.Struct({
    version_types: Schema.StructWithRest(
      Schema.Struct({
        version_type: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              version_types: Schema.StructWithRest(
                Schema.Struct({
                  version_type: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({ id: Schema.optionalKey(Schema.String) }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['id'].includes(key)),
                      ),
                    ),
                  ).check(Schema.isMinLength(1)),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['version_type'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'version_types'].includes(key)),
            ),
          ),
        ).check(Schema.isMinLength(1)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['version_type'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['version_types'].includes(key))),
)

export type VersionTypesWithId = Schema.Schema.Type<typeof VersionTypesWithIdSchema>

export const WarningSchema = Schema.StructWithRest(
  Schema.Struct({
    '#text': Schema.optionalKey(Schema.String),
    short_description: Schema.optionalKey(Schema.String),
    warning_code: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['#text', 'short_description', 'warning_code'].includes(key)),
  ),
)

export type Warning = Schema.Schema.Type<typeof WarningSchema>

export const WarningTextSchema = Schema.StructWithRest(
  Schema.Struct({
    '#text': Schema.optionalKey(Schema.String),
    length: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['#text', 'length'].includes(key)),
  ),
)

export type WarningText = Schema.Schema.Type<typeof WarningTextSchema>

export const WarningsSchema = Schema.StructWithRest(
  Schema.Struct({
    warning: Schema.optionalKey(Schema.Array(WarningSchema)),
    warning_text: Schema.optionalKey(Schema.Array(WarningTextSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['warning', 'warning_text'].includes(key)),
  ),
)

export type Warnings = Schema.Schema.Type<typeof WarningsSchema>

export const VersionGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.StructWithRest(
      Schema.Struct({
        aspect_ratio: Schema.optionalKey(Schema.String),
        competition_warning: Schema.optionalKey(CompetitionWarningSchema),
        duration: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
            ),
          ),
        ),
        identifiers: Schema.optionalKey(IdentifiersSchema),
        ids: Schema.optionalKey(IdsSchema),
        pid: PidSchema,
        types_with_id: Schema.optionalKey(TypesWithIdSchema),
        updated_time: UpdatedTimeSchema,
        version: Schema.StructWithRest(
          Schema.Struct({
            aspect_ratio: Schema.optionalKey(Schema.String),
            competition_warning: Schema.optionalKey(CompetitionWarningSchema),
            duration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(-)?P(?:([0-9,.]*)Y)?(?:([0-9,.]*)M)?(?:([0-9,.]*)W)?(?:([0-9,.]*)D)?(?:T(?:([0-9,.]*)H)?(?:([0-9,.]*)M)?(?:([0-9,.]*)S)?)?$/,
                ),
              ),
            ),
            identifiers: Schema.optionalKey(IdentifiersSchema),
            ids: Schema.optionalKey(IdsSchema),
            pid: PidSchema,
            types_with_id: Schema.optionalKey(TypesWithIdSchema),
            updated_time: UpdatedTimeSchema,
            version_of: Schema.optionalKey(PidReferenceSchema),
            version_types_with_id: Schema.optionalKey(VersionTypesWithIdSchema),
            warnings: Schema.optionalKey(WarningsSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'aspect_ratio',
                'competition_warning',
                'duration',
                'identifiers',
                'ids',
                'pid',
                'types_with_id',
                'updated_time',
                'version_of',
                'version_types_with_id',
                'warnings',
              ].includes(key),
            ),
          ),
        ),
        version_of: Schema.optionalKey(PidReferenceSchema),
        version_types_with_id: Schema.optionalKey(VersionTypesWithIdSchema),
        warnings: Schema.optionalKey(WarningsSchema),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'aspect_ratio',
            'competition_warning',
            'duration',
            'identifiers',
            'ids',
            'pid',
            'types_with_id',
            'updated_time',
            'version',
            'version_of',
            'version_types_with_id',
            'warnings',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['version'].includes(key))))

export type VersionGroup = Schema.Schema.Type<typeof VersionGroupSchema>

export const PublicationRightsSchema = Schema.StructWithRest(
  Schema.Struct({
    '#text': Schema.optionalKey(Schema.String),
    context: Schema.optionalKey(Schema.String),
    platform: Schema.optionalKey(Schema.String),
    territory: Schema.optionalKey(Schema.String),
    transport: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['#text', 'context', 'platform', 'territory', 'transport'].includes(key),
    ),
  ),
)

export type PublicationRights = Schema.Schema.Type<typeof PublicationRightsSchema>

export const ScheduledPublicationRightsSchema = Schema.StructWithRest(
  Schema.Struct({ publication_rights: Schema.optionalKey(Schema.Array(PublicationRightsSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['publication_rights'].includes(key)),
  ),
)

export type ScheduledPublicationRights = Schema.Schema.Type<typeof ScheduledPublicationRightsSchema>

export const WindowSchema = Schema.StructWithRest(
  Schema.Struct({
    accurate_programme_time: Schema.optionalKey(DateRangeSchema),
    ancestor_titles: Schema.optionalKey(AncestorTitlesSchema),
    ancestors_titles: Schema.optionalKey(AncestorsTitlesSchema),
    identifiers: Schema.optionalKey(IdentifiersSchema),
    ids: Schema.optionalKey(IdsSchema),
    image_link: Schema.optionalKey(ImageLinkSchema),
    images_mixin: Schema.optionalKey(ImagesMixinSchema),
    media_availability_time: Schema.optionalKey(DateRangeSchema),
    partner: PidSchema,
    pid: PidSchema,
    scheduled_publication_rights: Schema.optionalKey(ScheduledPublicationRightsSchema),
    scheduled_time: Schema.optionalKey(ScheduledTimeSchema),
    service: Schema.optionalKey(ServiceReferenceSchema),
    updated_time: Schema.optionalKey(UpdatedTimeSchema),
    window_of: Schema.optionalKey(Schema.Array(PidReferenceSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accurate_programme_time',
        'ancestor_titles',
        'ancestors_titles',
        'identifiers',
        'ids',
        'image_link',
        'images_mixin',
        'media_availability_time',
        'partner',
        'pid',
        'scheduled_publication_rights',
        'scheduled_time',
        'service',
        'updated_time',
        'window_of',
      ].includes(key),
    ),
  ),
)

export type Window = Schema.Schema.Type<typeof WindowSchema>

export const ResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    availability: Schema.optionalKey(AvailabilitySchema),
    brand: Schema.optionalKey(BrandSchema),
    broadcast: Schema.optionalKey(BroadcastSchema),
    chapter: Schema.optionalKey(ItemSchema),
    clip: Schema.optionalKey(ClipSchema),
    collection: Schema.optionalKey(GroupBodySchema),
    contributor: Schema.optionalKey(ContributorSchema),
    episode: Schema.optionalKey(EpisodeSchema),
    franchise: Schema.optionalKey(GroupBodySchema),
    gallery: Schema.optionalKey(GroupBodySchema),
    highlight: Schema.optionalKey(ItemSchema),
    image: Schema.optionalKey(ImageSchema),
    master_brand: Schema.optionalKey(MasterBrandSchema),
    more_than: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    music: Schema.optionalKey(ItemSchema),
    other: Schema.optionalKey(ItemSchema),
    page: Schema.Number.check(Schema.isInt()),
    page_size: Schema.Number.check(Schema.isInt()),
    promotion: Schema.optionalKey(PromotionSchema),
    season: Schema.optionalKey(GroupBodySchema),
    series: Schema.optionalKey(SeriesSchema),
    service: Schema.optionalKey(ServiceSchema),
    speech: Schema.optionalKey(ItemSchema),
    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    version_group: Schema.optionalKey(VersionGroupSchema),
    window: Schema.optionalKey(WindowSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'availability',
        'brand',
        'broadcast',
        'chapter',
        'clip',
        'collection',
        'contributor',
        'episode',
        'franchise',
        'gallery',
        'highlight',
        'image',
        'master_brand',
        'more_than',
        'music',
        'other',
        'page',
        'page_size',
        'promotion',
        'season',
        'series',
        'service',
        'speech',
        'total',
        'version_group',
        'window',
      ].includes(key),
    ),
  ),
)

export type Results = Schema.Schema.Type<typeof ResultsSchema>

export const NitroSchema = Schema.Struct({
  deprecations: Schema.optionalKey(DeprecationsSchema),
  filters: Schema.optionalKey(FiltersSchema),
  mixins: Schema.optionalKey(MixinsSchema),
  pagination: Schema.optionalKey(PaginationSchema),
  results: Schema.optionalKey(ResultsSchema),
  sorts: Schema.optionalKey(SortsSchema),
})

export type Nitro = Schema.Schema.Type<typeof NitroSchema>

export const OtherSchema = ItemSchema

export type Other = Schema.Schema.Type<typeof OtherSchema>

export const PartnerSchema = PidSchema

export type Partner = Schema.Schema.Type<typeof PartnerSchema>

export const PromotionOfSchema = PidReferenceSchema

export type PromotionOf = Schema.Schema.Type<typeof PromotionOfSchema>

export const PublishedTimeSchema = BroadcastTimeSchema

export type PublishedTime = Schema.Schema.Type<typeof PublishedTimeSchema>

export const ScheduleDateSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}.*$/),
)

export type ScheduleDate = Schema.Schema.Type<typeof ScheduleDateSchema>

export const SeasonSchema = GroupBodySchema

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const SeriesOfSchema = PidReferenceSchema

export type SeriesOf = Schema.Schema.Type<typeof SeriesOfSchema>

export const SpeechSchema = ItemSchema

export type Speech = Schema.Schema.Type<typeof SpeechSchema>

export const VersionOfSchema = PidReferenceSchema

export type VersionOf = Schema.Schema.Type<typeof VersionOfSchema>

export const WindowOfSchema = PidReferenceSchema

export type WindowOf = Schema.Schema.Type<typeof WindowOfSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getHandler = defineHandler({})

export const getAvailabilitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Literal('scheduled_start')),
      sort_direction: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
      availability: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('available'))),
        ),
      ),
      descendants_of: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      media_set: Schema.optionalKey(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      territory: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['uk', 'nonuk', 'world']))),
        ),
      ),
      debug: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getBroadcastsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Literal('start_date')),
      sort_direction: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
      mixin: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('titles'))),
        ),
      ),
      authority: Schema.optionalKey(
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
      descendants_of: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      end_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      format: Schema.optionalKey(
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
      genre: Schema.optionalKey(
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
      id: Schema.optionalKey(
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
      item: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      people: Schema.optionalKey(Schema.String),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      schedule_day: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      schedule_day_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      schedule_day_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      service_master_brand: Schema.optionalKey(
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
      sid: Schema.optionalKey(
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
      start_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      version: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Literal('pid')),
      sort_direction: Schema.optionalKey(Schema.Literal('descending')),
      mixin: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['alternate_images', 'group_for', 'images', 'related_links']),
            ),
          ),
        ),
      ),
      for_descendants_of: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      for_programme: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      group: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      group_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['collection', 'franchise', 'gallery', 'season'])),
          ),
        ),
      ),
      member: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      embargoed: Schema.optionalKey(Schema.Literals(['include', 'exclude', 'only'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Literals(['group_position', 'pid'])),
      sort_direction: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
      group: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      image_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['standard', 'podcast', 'store', 'portrait', 'letterbox']),
            ),
          ),
        ),
      ),
      is_alternate_image_for: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      is_image_for: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      embargoed: Schema.optionalKey(Schema.Literals(['include', 'exclude', 'only'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Literal('pid')),
      sort_direction: Schema.optionalKey(Schema.Literal('descending')),
      mixin: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['contributions', 'images', 'offset', 'play_event'])),
          ),
        ),
      ),
      authority: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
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
      id_type: Schema.optionalKey(Schema.String),
      item_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['chapter', 'highlight', 'music', 'speech', 'other'])),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      people: Schema.optionalKey(Schema.String),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      programme: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      segment_event: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getMasterBrandsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Literal('mid')),
      sort_direction: Schema.optionalKey(Schema.Literal('ascending')),
      mixin: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('images'))),
        ),
      ),
      mid: Schema.optionalKey(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authority: Schema.optionalKey(Schema.String),
      has_external_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['true', 'false']))),
        ),
      ),
      id: Schema.optionalKey(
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
      id_type: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      programme: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getPipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getProgrammeDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_pid: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      pid: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getProgrammesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(
        Schema.Literals([
          'group_position',
          'pid',
          'position',
          'promotion',
          'release_date',
          'relevance',
          'scheduled_start',
          'strict_title',
          'title',
          'tree',
        ]),
      ),
      sort_direction: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
      mixin: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'alternate_images',
                'ancestor_titles',
                'availability',
                'available_simulcasts',
                'available_versions',
                'available_webcasts',
                'contributions',
                'duration',
                'genre_groupings',
                'genre_groups',
                'images',
                'is_embeddable',
                'previous_next',
                'programme_type',
                'related_links',
                'titles',
                'versions_availability',
              ]),
            ),
          ),
        ),
      ),
      audio_described: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['true', 'false']))),
        ),
      ),
      availability: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['available', 'pending']))),
        ),
      ),
      availability_entity_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['episode', 'clip']))),
        ),
      ),
      availability_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      availability_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['ondemand', 'webcast', 'simulcast']))),
        ),
      ),
      children_of: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      descendants_of: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      duration: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['short', 'medium', 'long']))),
        ),
      ),
      entity_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['brand', 'series', 'episode', 'clip']))),
        ),
      ),
      format: Schema.optionalKey(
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
      genre: Schema.optionalKey(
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
      group: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      initial_letter: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 1, {
            expected: 'a string of 1 character',
          }),
        ),
      ),
      initial_letter_end: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 1, {
            expected: 'a string of 1 character',
          }),
        ),
      ),
      initial_letter_start: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 1, {
            expected: 'a string of 1 character',
          }),
        ),
      ),
      initial_letter_strict: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 1, {
                  expected: 'a string of 1 character',
                }),
              ),
            ),
          ),
        ),
      ),
      item: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      master_brand: Schema.optionalKey(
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
      media_set: Schema.optionalKey(Schema.String),
      media_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['audio', 'audio_video']))),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      payment_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['free', 'bbcstore', 'uscansvod']))),
        ),
      ),
      people: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      promoted_for: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      signed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['exclusive', 'inclusive', 'exclude']))),
        ),
      ),
      tag_name: Schema.optionalKey(Schema.String),
      tag_scheme: Schema.optionalKey(Schema.String),
      tleo: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['true', 'false']))),
        ),
      ),
      version: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      embargoed: Schema.optionalKey(Schema.Literals(['include', 'exclude', 'only'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getPromotionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mixin: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('related_links'))),
        ),
      ),
      context: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      promoted_by: Schema.optionalKey(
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
      promoted_for: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('current'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getSchedulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Literal('start_date')),
      sort_direction: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
      mixin: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['ancestor_titles', 'images', 'titles']))),
        ),
      ),
      authority: Schema.optionalKey(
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
      descendants_of: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      end_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      format: Schema.optionalKey(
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
      genre: Schema.optionalKey(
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
      group: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      ),
      id: Schema.optionalKey(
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
      id_type: Schema.optionalKey(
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
      item: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      people: Schema.optionalKey(Schema.String),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      repeat: Schema.optionalKey(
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
      schedule_day: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      schedule_day_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      schedule_day_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      service_master_brand: Schema.optionalKey(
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
      sid: Schema.optionalKey(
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
      start_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      version: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getSchemaHandler = defineHandler({})

export const getServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      mid: Schema.optionalKey(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      service_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'Interactive',
                'Local Radio',
                'Master Brand Only',
                'National Radio',
                'On Demand',
                'Regional Radio',
                'Simulcast',
                'TV',
                'Web Only',
                'Webcast',
              ]),
            ),
          ),
        ),
      ),
      sid: Schema.optionalKey(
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
      start_from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      start_to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1BrandsPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1BrandsPidFranchisesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1EpisodesPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1EpisodesPidAncestorsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1EpisodesPidFormatsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1EpisodesPidGenreGroupsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1ImagesPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1MasterBrandsMbidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mbid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getV1PromotionsPidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })),
  response: Schema.toStandardSchemaV1(NitroSchema),
})

export const getVersionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      availability: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('available'))),
        ),
      ),
      descendants_of: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      media_set: Schema.optionalKey(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partner_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      partner_pid: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).pipe(Schema.withDecodingDefaultType(Effect.succeed('s0000001'))),
          ),
        ),
      ),
      payment_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['free', 'bbcstore', 'uscansvod']))),
        ),
      ),
      pid: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
                Schema.makeFilter((input) => [...input].length >= 8, {
                  expected: 'a string of at least 8 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      embargoed: Schema.optionalKey(Schema.Literals(['include', 'exclude', 'only'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(NitroSchema),
})
