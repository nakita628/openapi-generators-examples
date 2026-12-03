import { t } from 'elysia'

export const AcceptParamsSchema = t.String({ example: 'application/json' })

export const ContentTypeParamsSchema = t.String({ example: 'application/json' })

export const RESTRangeParamsSchema = t.String({ example: 'resources=0-10' })

export const FieldsParamsSchema = t.String({ default: 'email,firstName,document' })

export const KeywordParamsSchema = t.String({ example: 'String to search' })

export const SchemaParamsSchema = t.String({ example: 'schema' })

export const SizeParamsSchema = t.Integer({ maximum: 9007199254740991, default: 100 })

export const SortParamsSchema = t.String({ default: 'firstName ASC' })

export const TokenParamsSchema = t.String({ default: '{tokenValueExample}' })

export const WhereParamsSchema = t.String({ example: 'firstName is not null.' })

export const DataEntityNameParamsSchema = t.String({ example: 'Client' })

export const IdParamsSchema = t.String({ example: 'Client-b818cbda-e489-11e6-94f4-0ac138d2d42e' })

export const IndexNameParamsSchema = t.String({ example: '{{index_name}}' })

export const SchemaNameParamsSchema = t.String({ example: '{{schema}}' })

export const VersionIdParamsSchema = t.String({ default: '123456789abc' })
