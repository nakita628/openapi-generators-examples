import { t, type UnwrapSchema } from 'elysia'
import { AssociationSchema } from '../../components/schemas'

export const AssociationsModel = {
  getAssociationsByObjectParams: t.Object({
    ObjectId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getAssociationsByObjectQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 100, example: 50 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, example: 2 })),
    sort: t.Optional(
      t.UnionEnum(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc'], {
        example: 'Associations/{ObjectId}?sort=CreatedDateUtc',
        default: 'CreatedDateUtc',
      }),
    ),
    direction: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], {
        example: 'Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC',
        default: undefined,
      }),
    ),
  }),
  getAssociationsByObjectHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getAssociationsByObjectResponse200: t.Array(AssociationSchema),
  getAssociationsCountQuery: t.Object({
    ObjectIds: t.Array(
      t.String({ format: 'uuid', example: '1270bf7c-5d18-473a-9231-1e36c4bd33ed' }),
    ),
  }),
  getAssociationsCountHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getAssociationsCountResponse200: t.Object(
    {},
    {
      example:
        '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
    },
  ),
} as const

export type AssociationsModel = {
  [k in keyof typeof AssociationsModel]: UnwrapSchema<(typeof AssociationsModel)[k]>
}
