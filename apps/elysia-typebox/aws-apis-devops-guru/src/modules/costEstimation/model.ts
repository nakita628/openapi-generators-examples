import { t, type UnwrapSchema } from 'elysia'
import {
  CloudFormationCostEstimationResourceCollectionFilterSchema,
  TagCostEstimationResourceCollectionFiltersSchema,
} from '../../components/schemas'

export const CostEstimationModel = {
  GetCostEstimationQuery: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
  }),
  GetCostEstimationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartCostEstimationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartCostEstimationBody: t.Object({
    ResourceCollection: t.Object(
      {
        CloudFormation: t.Optional(
          t.Intersect([CloudFormationCostEstimationResourceCollectionFilterSchema, t.Unknown()]),
        ),
        Tags: t.Optional(
          t.Intersect([TagCostEstimationResourceCollectionFiltersSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'Information about a filter used to specify which Amazon Web Services resources are analyzed to create a monthly DevOps Guru cost estimate. For more information, see <a href="https://docs.aws.amazon.com/devops-guru/latest/userguide/cost-estimate.html">Estimate your Amazon DevOps Guru costs</a> and <a href="http://aws.amazon.com/devops-guru/pricing/">Amazon DevOps Guru pricing</a>. ',
      },
    ),
    ClientToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]+[a-zA-Z0-9-]*$',
        minLength: 1,
        maxLength: 100,
        description: 'The idempotency token used to identify each cost estimate request.',
      }),
    ),
  }),
} as const

export type CostEstimationModel = {
  [k in keyof typeof CostEstimationModel]: UnwrapSchema<(typeof CostEstimationModel)[k]>
}
