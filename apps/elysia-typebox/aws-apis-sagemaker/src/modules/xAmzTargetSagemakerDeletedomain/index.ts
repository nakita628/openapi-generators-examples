import { Elysia, t } from 'elysia'
import {
  DeleteDomainRequestSchema,
  DomainIdSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
  RetentionPolicySchema,
  RetentionTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletedomainModel } from './model'

export const xAmzTargetSagemakerDeletedomain = new Elysia()
  .model({
    DeleteDomainRequest: DeleteDomainRequestSchema,
    DomainId: DomainIdSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RetentionPolicy: RetentionPolicySchema,
    RetentionType: RetentionTypeSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteDomain', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletedomainModel.DeleteDomainHeaders,
    body: 'DeleteDomainRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Used to delete a domain. If you onboarded with IAM mode, you will need to delete your domain to onboard again using IAM Identity Center. Use with caution. All of the members of the domain will lose access to their EFS volume, including data, notebooks, and other artifacts. ',
      operationId: 'DeleteDomain',
    },
  })
