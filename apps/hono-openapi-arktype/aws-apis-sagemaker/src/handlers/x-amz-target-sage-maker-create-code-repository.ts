import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CreateCodeRepositoryOutputSchema, CreateCodeRepositoryInputSchema } from '../components'

export const xAmzTargetSageMakerCreateCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateCodeRepository',
  describeRoute({
    operationId: 'CreateCodeRepository',
    description:
      '<p>Creates a Git repository as a resource in your SageMaker account. You can associate the repository with notebook instances so that you can use Git source control for the notebooks you create. The Git repository is a resource in your SageMaker account, so it can be associated with more than one notebook instance, and it persists independently from the lifecycle of any notebook instances it is associated with.</p> <p>The repository can be hosted either in <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html">Amazon Web Services CodeCommit</a> or in any other Git repository.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateCodeRepositoryOutputSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateCodeRepository'",
    }),
  ),
  validator('json', CreateCodeRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
