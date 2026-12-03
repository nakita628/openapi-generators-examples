import { Elysia } from 'elysia'
import {
  AssociationDoesNotExistSchema,
  AssociationIdSchema,
  AssociationIdListSchema,
  InvalidAssociationSchema,
  StartAssociationsOnceRequestSchema,
  StartAssociationsOnceResultSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmStartassociationsonceModel } from './model'

export const xAmzTargetAmazonssmStartassociationsonce = new Elysia()
  .model({
    AssociationDoesNotExist: AssociationDoesNotExistSchema,
    AssociationId: AssociationIdSchema,
    AssociationIdList: AssociationIdListSchema,
    InvalidAssociation: InvalidAssociationSchema,
    StartAssociationsOnceRequest: StartAssociationsOnceRequestSchema,
    StartAssociationsOnceResult: StartAssociationsOnceResultSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.StartAssociationsOnce', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmStartassociationsonceModel.StartAssociationsOnceHeaders,
    body: 'StartAssociationsOnceRequest',
    response: {
      200: 'StartAssociationsOnceResult',
      480: 'InvalidAssociation',
      481: 'AssociationDoesNotExist',
    },
    detail: {
      tags: [],
      description:
        'Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations.',
      operationId: 'StartAssociationsOnce',
    },
  })
