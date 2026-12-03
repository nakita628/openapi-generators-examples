import { Type, type Static } from 'typebox'

export const ContentDispositionSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
    fileName: Type.Optional(Type.String()),
    creationDate: Type.Optional(Type.String({ format: 'date-time' })),
    modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
    readDate: Type.Optional(Type.String({ format: 'date-time' })),
    size: Type.Optional(Type.Integer()),
  },
  { ref: 'ContentDisposition' },
)

export type ContentDisposition = Static<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = Type.Object({}, { ref: 'MessageBodyWorkers' })

export type MessageBodyWorkers = Static<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = Type.Object(
  {
    value: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'ParameterizedHeader' },
)

export type ParameterizedHeader = Static<typeof ParameterizedHeaderSchema>

export const BodyPartSchema = Type.Cyclic(
  {
    MultiPartSchema: Type.Object({
      contentDisposition: Type.Optional(ContentDispositionSchema),
      entity: Type.Optional(Type.Object({})),
      headers: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(Type.String()) },
        ),
      ),
      mediaType: Type.Optional(
        Type.Object({
          type: Type.Optional(Type.String()),
          subtype: Type.Optional(Type.String()),
          parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
          wildcardType: Type.Optional(Type.Boolean()),
          wildcardSubtype: Type.Optional(Type.Boolean()),
        }),
      ),
      messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
      parent: Type.Optional(Type.Ref('MultiPartSchema')),
      providers: Type.Optional(Type.Object({})),
      bodyParts: Type.Optional(Type.Array(Type.Ref('BodyPartSchema'))),
      parameterizedHeaders: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
        ),
      ),
    }),
    BodyPartSchema: Type.Object({
      contentDisposition: Type.Optional(ContentDispositionSchema),
      entity: Type.Optional(Type.Object({})),
      headers: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(Type.String()) },
        ),
      ),
      mediaType: Type.Optional(
        Type.Object({
          type: Type.Optional(Type.String()),
          subtype: Type.Optional(Type.String()),
          parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
          wildcardType: Type.Optional(Type.Boolean()),
          wildcardSubtype: Type.Optional(Type.Boolean()),
        }),
      ),
      messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
      parent: Type.Optional(Type.Ref('MultiPartSchema')),
      providers: Type.Optional(Type.Object({})),
      parameterizedHeaders: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
        ),
      ),
    }),
  },
  'BodyPartSchema',
  { ref: 'BodyPart' },
)

export type BodyPart = Static<typeof BodyPartSchema>

export const MultiPartSchema = Type.Cyclic(
  {
    BodyPartSchema: Type.Object({
      contentDisposition: Type.Optional(ContentDispositionSchema),
      entity: Type.Optional(Type.Object({})),
      headers: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(Type.String()) },
        ),
      ),
      mediaType: Type.Optional(
        Type.Object({
          type: Type.Optional(Type.String()),
          subtype: Type.Optional(Type.String()),
          parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
          wildcardType: Type.Optional(Type.Boolean()),
          wildcardSubtype: Type.Optional(Type.Boolean()),
        }),
      ),
      messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
      parent: Type.Optional(Type.Ref('MultiPartSchema')),
      providers: Type.Optional(Type.Object({})),
      parameterizedHeaders: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
        ),
      ),
    }),
    MultiPartSchema: Type.Object({
      contentDisposition: Type.Optional(ContentDispositionSchema),
      entity: Type.Optional(Type.Object({})),
      headers: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(Type.String()) },
        ),
      ),
      mediaType: Type.Optional(
        Type.Object({
          type: Type.Optional(Type.String()),
          subtype: Type.Optional(Type.String()),
          parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
          wildcardType: Type.Optional(Type.Boolean()),
          wildcardSubtype: Type.Optional(Type.Boolean()),
        }),
      ),
      messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
      parent: Type.Optional(Type.Ref('MultiPartSchema')),
      providers: Type.Optional(Type.Object({})),
      bodyParts: Type.Optional(Type.Array(Type.Ref('BodyPartSchema'))),
      parameterizedHeaders: Type.Optional(
        Type.Object(
          { empty: Type.Optional(Type.Boolean()) },
          { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
        ),
      ),
    }),
  },
  'MultiPartSchema',
  { ref: 'MultiPart' },
)

export type MultiPart = Static<typeof MultiPartSchema>

export const FormDataContentDispositionSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
    fileName: Type.Optional(Type.String()),
    creationDate: Type.Optional(Type.String({ format: 'date-time' })),
    modificationDate: Type.Optional(Type.String({ format: 'date-time' })),
    readDate: Type.Optional(Type.String({ format: 'date-time' })),
    size: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'FormDataContentDisposition' },
)

export type FormDataContentDisposition = Static<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = Type.Object(
  {
    contentDisposition: Type.Optional(ContentDispositionSchema),
    entity: Type.Optional(Type.Object({})),
    headers: Type.Optional(
      Type.Object(
        { empty: Type.Optional(Type.Boolean()) },
        { additionalProperties: Type.Array(Type.String()) },
      ),
    ),
    mediaType: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.String()),
        subtype: Type.Optional(Type.String()),
        parameters: Type.Optional(Type.Record(Type.String(), Type.String())),
        wildcardType: Type.Optional(Type.Boolean()),
        wildcardSubtype: Type.Optional(Type.Boolean()),
      }),
    ),
    messageBodyWorkers: Type.Optional(MessageBodyWorkersSchema),
    parent: Type.Optional(MultiPartSchema),
    providers: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    formDataContentDisposition: Type.Optional(FormDataContentDispositionSchema),
    simple: Type.Optional(Type.Boolean()),
    parameterizedHeaders: Type.Optional(
      Type.Object(
        { empty: Type.Optional(Type.Boolean()) },
        { additionalProperties: Type.Array(ParameterizedHeaderSchema) },
      ),
    ),
  },
  {
    ref: 'FormDataBodyPart',
    description:
      'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
    examples: ['file=@2018-report.pdf'],
  },
)

export type FormDataBodyPart = Static<typeof FormDataBodyPartSchema>

export const ZoneRulesSchema = Type.Cyclic(
  {
    ZoneOffsetTransitionSchema: Type.Object({
      offsetBefore: Type.Optional(Type.Ref('ZoneOffsetSchema')),
      offsetAfter: Type.Optional(Type.Ref('ZoneOffsetSchema')),
      dateTimeAfter: Type.Optional(Type.String({ format: 'date-time' })),
      dateTimeBefore: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    ZoneOffsetSchema: Type.Object({
      id: Type.Optional(Type.String()),
      rules: Type.Optional(Type.Ref('ZoneRulesSchema')),
    }),
    ZoneRulesSchema: Type.Object({
      transitions: Type.Optional(Type.Array(Type.Ref('ZoneOffsetTransitionSchema'))),
    }),
  },
  'ZoneRulesSchema',
  { ref: 'ZoneRules' },
)

export type ZoneRules = Static<typeof ZoneRulesSchema>

export const ZoneOffsetTransitionSchema = Type.Cyclic(
  {
    ZoneRulesSchema: Type.Object({
      transitions: Type.Optional(Type.Array(Type.Ref('ZoneOffsetTransitionSchema'))),
    }),
    ZoneOffsetSchema: Type.Object({
      id: Type.Optional(Type.String()),
      rules: Type.Optional(Type.Ref('ZoneRulesSchema')),
    }),
    ZoneOffsetTransitionSchema: Type.Object({
      offsetBefore: Type.Optional(Type.Ref('ZoneOffsetSchema')),
      offsetAfter: Type.Optional(Type.Ref('ZoneOffsetSchema')),
      dateTimeAfter: Type.Optional(Type.String({ format: 'date-time' })),
      dateTimeBefore: Type.Optional(Type.String({ format: 'date-time' })),
    }),
  },
  'ZoneOffsetTransitionSchema',
  { ref: 'ZoneOffsetTransition' },
)

export type ZoneOffsetTransition = Static<typeof ZoneOffsetTransitionSchema>

export const ZoneOffsetSchema = Type.Cyclic(
  {
    ZoneOffsetTransitionSchema: Type.Object({
      offsetBefore: Type.Optional(Type.Ref('ZoneOffsetSchema')),
      offsetAfter: Type.Optional(Type.Ref('ZoneOffsetSchema')),
      dateTimeAfter: Type.Optional(Type.String({ format: 'date-time' })),
      dateTimeBefore: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    ZoneRulesSchema: Type.Object({
      transitions: Type.Optional(Type.Array(Type.Ref('ZoneOffsetTransitionSchema'))),
    }),
    ZoneOffsetSchema: Type.Object({
      id: Type.Optional(Type.String()),
      rules: Type.Optional(Type.Ref('ZoneRulesSchema')),
    }),
  },
  'ZoneOffsetSchema',
  { ref: 'ZoneOffset' },
)

export type ZoneOffset = Static<typeof ZoneOffsetSchema>

export const ZoneIdSchema = Type.Object(
  { rules: Type.Optional(ZoneRulesSchema) },
  { ref: 'ZoneId' },
)

export type ZoneId = Static<typeof ZoneIdSchema>
