import { t } from 'elysia'
import { DictionaryTypeSchema, ObjectIDSchema, RuleIDSchema, UserIDSchema } from './schemas'

export const PathInPathParamsSchema = t.String({ example: '/keys' })

export const ParametersParamsSchema = t.Object({})

export const IndexNameParamsSchema = t.String({ example: 'ALGOLIA_INDEX_NAME' })

export const ObjectIDParamsSchema = ObjectIDSchema

export const GetVersionParamsSchema = t.Integer({ maximum: 9007199254740991, default: 1 })

export const ForwardToReplicasParamsSchema = t.Boolean()

export const ParametersObjectIDParamsSchema = t.String({ example: 'synonymID' })

export const ReplaceExistingSynonymsParamsSchema = t.Boolean()

export const KeyStringParamsSchema = t.String({ example: 'ALGOLIA_API_KEY' })

export const ObjectIDRuleParamsSchema = RuleIDSchema

export const ClearExistingRulesParamsSchema = t.Boolean()

export const DictionaryNameParamsSchema = DictionaryTypeSchema

export const PageParamsSchema = t.Union(
  [t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()],
  { default: null },
)

export const HitsPerPageParamsSchema = t.Integer({ maximum: 9007199254740991, default: 100 })

export const UserIDInHeaderParamsSchema = UserIDSchema

export const UserIDInPathParamsSchema = UserIDSchema
