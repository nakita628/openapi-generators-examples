import { t } from 'elysia'

export const ContentDispositionSchema = t.Object({
  type: t.Optional(t.String()),
  parameters: t.Optional(t.Record(t.String(), t.String())),
  fileName: t.Optional(t.String()),
  creationDate: t.Optional(t.Date()),
  modificationDate: t.Optional(t.Date()),
  readDate: t.Optional(t.Date()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const MessageBodyWorkersSchema = t.Object({})

export const ParameterizedHeaderSchema = t.Object({
  value: t.Optional(t.String()),
  parameters: t.Optional(t.Record(t.String(), t.String())),
})

export const MultiPartSchema = t.Recursive((Self) =>
  t.Object({
    contentDisposition: t.Optional(ContentDispositionSchema),
    entity: t.Optional(t.Object({})),
    headers: t.Optional(
      t.Object({ empty: t.Optional(t.Boolean()) }, { additionalProperties: t.Array(t.String()) }),
    ),
    mediaType: t.Optional(
      t.Object({
        type: t.Optional(t.String()),
        subtype: t.Optional(t.String()),
        parameters: t.Optional(t.Record(t.String(), t.String())),
        wildcardType: t.Optional(t.Boolean()),
        wildcardSubtype: t.Optional(t.Boolean()),
      }),
    ),
    messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
    parent: t.Optional(Self),
    providers: t.Optional(t.Object({})),
    bodyParts: t.Optional(
      t.Array(
        t.Object({
          contentDisposition: t.Optional(ContentDispositionSchema),
          entity: t.Optional(t.Object({})),
          headers: t.Optional(
            t.Object(
              { empty: t.Optional(t.Boolean()) },
              { additionalProperties: t.Array(t.String()) },
            ),
          ),
          mediaType: t.Optional(
            t.Object({
              type: t.Optional(t.String()),
              subtype: t.Optional(t.String()),
              parameters: t.Optional(t.Record(t.String(), t.String())),
              wildcardType: t.Optional(t.Boolean()),
              wildcardSubtype: t.Optional(t.Boolean()),
            }),
          ),
          messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
          parent: t.Optional(Self),
          providers: t.Optional(t.Object({})),
          parameterizedHeaders: t.Optional(
            t.Object(
              { empty: t.Optional(t.Boolean()) },
              { additionalProperties: t.Array(ParameterizedHeaderSchema) },
            ),
          ),
        }),
      ),
    ),
    parameterizedHeaders: t.Optional(
      t.Object(
        { empty: t.Optional(t.Boolean()) },
        { additionalProperties: t.Array(ParameterizedHeaderSchema) },
      ),
    ),
  }),
)

export const BodyPartSchema = t.Object({
  contentDisposition: t.Optional(ContentDispositionSchema),
  entity: t.Optional(t.Object({})),
  headers: t.Optional(
    t.Object({ empty: t.Optional(t.Boolean()) }, { additionalProperties: t.Array(t.String()) }),
  ),
  mediaType: t.Optional(
    t.Object({
      type: t.Optional(t.String()),
      subtype: t.Optional(t.String()),
      parameters: t.Optional(t.Record(t.String(), t.String())),
      wildcardType: t.Optional(t.Boolean()),
      wildcardSubtype: t.Optional(t.Boolean()),
    }),
  ),
  messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
  parent: t.Optional(MultiPartSchema),
  providers: t.Optional(t.Object({})),
  parameterizedHeaders: t.Optional(
    t.Object(
      { empty: t.Optional(t.Boolean()) },
      { additionalProperties: t.Array(ParameterizedHeaderSchema) },
    ),
  ),
})

export const FormDataContentDispositionSchema = t.Object({
  type: t.Optional(t.String()),
  parameters: t.Optional(t.Record(t.String(), t.String())),
  fileName: t.Optional(t.String()),
  creationDate: t.Optional(t.Date()),
  modificationDate: t.Optional(t.Date()),
  readDate: t.Optional(t.Date()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
})

export const FormDataBodyPartSchema = t.Object(
  {
    contentDisposition: t.Optional(ContentDispositionSchema),
    entity: t.Optional(t.Object({})),
    headers: t.Optional(
      t.Object({ empty: t.Optional(t.Boolean()) }, { additionalProperties: t.Array(t.String()) }),
    ),
    mediaType: t.Optional(
      t.Object({
        type: t.Optional(t.String()),
        subtype: t.Optional(t.String()),
        parameters: t.Optional(t.Record(t.String(), t.String())),
        wildcardType: t.Optional(t.Boolean()),
        wildcardSubtype: t.Optional(t.Boolean()),
      }),
    ),
    messageBodyWorkers: t.Optional(MessageBodyWorkersSchema),
    parent: t.Optional(MultiPartSchema),
    providers: t.Optional(t.Object({})),
    name: t.Optional(t.String()),
    value: t.Optional(t.String()),
    formDataContentDisposition: t.Optional(FormDataContentDispositionSchema),
    simple: t.Optional(t.Boolean()),
    parameterizedHeaders: t.Optional(
      t.Object(
        { empty: t.Optional(t.Boolean()) },
        { additionalProperties: t.Array(ParameterizedHeaderSchema) },
      ),
    ),
  },
  {
    example: 'file=@2018-report.pdf',
    description:
      'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
  },
)

const ZoneOffsetModule = t.Module({
  ZoneOffset: t.Object({ id: t.Optional(t.String()), rules: t.Optional(t.Ref('ZoneRules')) }),
  ZoneOffsetTransition: t.Object({
    offsetBefore: t.Optional(t.Ref('ZoneOffset')),
    offsetAfter: t.Optional(t.Ref('ZoneOffset')),
    dateTimeAfter: t.Optional(t.Date()),
    dateTimeBefore: t.Optional(t.Date()),
  }),
  ZoneRules: t.Object({ transitions: t.Optional(t.Array(t.Ref('ZoneOffsetTransition'))) }),
})

export const ZoneOffsetSchema = ZoneOffsetModule.Import('ZoneOffset')

export const ZoneOffsetTransitionSchema = ZoneOffsetModule.Import('ZoneOffsetTransition')

export const ZoneRulesSchema = ZoneOffsetModule.Import('ZoneRules')

export const ZoneIdSchema = t.Object({ rules: t.Optional(ZoneRulesSchema) })
