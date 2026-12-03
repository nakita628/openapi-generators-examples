import { Type, type Static } from 'typebox'

export const DeclarativeFormFieldSchema = Type.Object(
  {
    id: Type.String(),
    title: Type.String(),
    description: Type.Optional(Type.String()),
    type: Type.Union([
      Type.Literal('text'),
      Type.Literal('password'),
      Type.Literal('email'),
      Type.Literal('tel'),
      Type.Literal('url'),
      Type.Literal('number'),
      Type.Literal('checkbox'),
      Type.Literal('multi-checkbox'),
      Type.Literal('radio'),
      Type.Literal('select'),
      Type.Literal('multi-select'),
    ]),
    placeholder: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    default: Type.Object({}),
    options: Type.Optional(
      Type.Array(
        Type.Union([Type.String(), Type.Object({ name: Type.String(), value: Type.Object({}) })]),
      ),
    ),
    value: Type.Union([
      Type.String(),
      Type.Integer(),
      Type.Number(),
      Type.Boolean(),
      Type.Array(Type.String()),
    ]),
    sensitive: Type.Optional(Type.Boolean()),
  },
  { ref: 'DeclarativeFormField' },
)

export type DeclarativeFormField = Static<typeof DeclarativeFormFieldSchema>

export const DeclarativeFormSchema = Type.Object(
  {
    id: Type.String(),
    priority: Type.Integer(),
    section_type: Type.Union([Type.Literal('admin'), Type.Literal('personal')]),
    section_id: Type.String(),
    storage_type: Type.Union([Type.Literal('internal'), Type.Literal('external')]),
    title: Type.String(),
    description: Type.Optional(Type.String()),
    doc_url: Type.Optional(Type.String()),
    app: Type.String(),
    fields: Type.Array(DeclarativeFormFieldSchema),
  },
  { ref: 'DeclarativeForm' },
)

export type DeclarativeForm = Static<typeof DeclarativeFormSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
