import { t } from 'elysia'

export const DeclarativeFormFieldSchema = t.Object({
  id: t.String(),
  title: t.String(),
  description: t.Optional(t.String()),
  type: t.UnionEnum(
    [
      'text',
      'password',
      'email',
      'tel',
      'url',
      'number',
      'checkbox',
      'multi-checkbox',
      'radio',
      'select',
      'multi-select',
    ],
    { default: undefined },
  ),
  placeholder: t.Optional(t.String()),
  label: t.Optional(t.String()),
  default: t.Object({}),
  options: t.Optional(
    t.Array(t.Union([t.String(), t.Object({ name: t.String(), value: t.Object({}) })])),
  ),
  value: t.Union([
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    t.Number({ format: 'double' }),
    t.Boolean(),
    t.Array(t.String()),
  ]),
  sensitive: t.Optional(t.Boolean()),
})

export const DeclarativeFormSchema = t.Object({
  id: t.String(),
  priority: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  section_type: t.UnionEnum(['admin', 'personal'], { default: undefined }),
  section_id: t.String(),
  storage_type: t.UnionEnum(['internal', 'external'], { default: undefined }),
  title: t.String(),
  description: t.Optional(t.String()),
  doc_url: t.Optional(t.String()),
  app: t.String(),
  fields: t.Array(DeclarativeFormFieldSchema),
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})
