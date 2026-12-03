import { Elysia, t } from 'elysia'
import {
  CollectionResponsePublicOwnerForwardPagingSchema,
  ForwardPagingSchema,
  NextPageSchema,
  PublicOwnerSchema,
  PublicTeamSchema,
} from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({
    CollectionResponsePublicOwnerForwardPaging: CollectionResponsePublicOwnerForwardPagingSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    PublicOwner: PublicOwnerSchema,
    PublicTeam: PublicTeamSchema,
  })
  .get('/crm/owners/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmOwners202609CrmOwnersV3Query,
    response: { 200: 'CollectionResponsePublicOwnerForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List owners',
      description:
        "Retrieve a paginated list of owners from your HubSpot account. This endpoint allows filtering by email and supports pagination through the 'after' parameter. You can also specify the maximum number of results per page and choose to include archived owners in the response.",
      operationId: 'get-/crm/owners/2026-09_/crm/owners/v3',
      security: [
        { oauth2: ['automation'] },
        { oauth2: ['crm.objects.owners.read'] },
        { oauth2: ['crm.pipelines.approval.read'] },
        { oauth2: ['crm.pipelines.governance.write'] },
      ],
    },
  })
  .get('/crm/owners/2026-09/:ownerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmOwners202609OwnerIdGetByIdParams,
    query: CrmModel.getCrmOwners202609OwnerIdGetByIdQuery,
    response: { 200: 'PublicOwner', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve a specific owner by ID',
      description: "Retrieve details of a specific owner using either their 'id' or 'userId'.",
      operationId: 'get-/crm/owners/2026-09/{ownerId}_getById',
      security: [
        { oauth2: ['automation'] },
        { oauth2: ['crm.objects.owners.read'] },
        { oauth2: ['crm.pipelines.approval.read'] },
        { oauth2: ['crm.pipelines.governance.write'] },
      ],
    },
  })
