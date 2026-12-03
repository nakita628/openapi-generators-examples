import { t } from 'elysia'
import { ResourceIdSchema } from './schemas'

export const CollectionExpandParamsSchema = t.String()

export const CollectionFieldsParamsSchema = t.String()

export const CollectionFilterParamsSchema = t.String()

export const CollectionLimitParamsSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const CollectionOffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CollectionQueryParamsSchema = t.String()

export const CollectionSortParamsSchema = t.Array(t.String())

export const CustomFieldResourceParamsSchema = t.UnionEnum(
  [
    'customers',
    'payment-instruments',
    'subscriptions',
    'transactions',
    'websites',
    'products',
    'plans',
    'bump-offers',
  ],
  { default: undefined },
)

export const CustomerIdParamsSchema = t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 })

export const ImageSizeParamsSchema = t.String({
  pattern: '^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$',
  example: '700x700',
})

export const MediaTypeJsonPdfParamsSchema = t.UnionEnum(['application/json', 'application/pdf'], {
  default: 'application/json',
})

export const OrganizationIdParamsSchema = ResourceIdSchema

export const ResourceIdParamsSchema = t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 })

export const SubscriptionExpandParamsSchema = t.String()

export const TagParamsSchema = t.String({ pattern: '^[@~\\-\\.\\w\\s]+$' })
