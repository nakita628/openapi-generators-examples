import { Elysia } from 'elysia'
import {
  CreateCliTokenResponseSchema,
  HostnameSchema,
  ResourceNotFoundExceptionSchema,
  TokenSchema,
} from '../../components/schemas'
import { ClitokenModel } from './model'

export const clitoken = new Elysia()
  .model({
    CreateCliTokenResponse: CreateCliTokenResponseSchema,
    Hostname: HostnameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Token: TokenSchema,
  })
  .post('/clitoken/:Name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ClitokenModel.CreateCliTokenParams,
    headers: ClitokenModel.CreateCliTokenHeaders,
    response: { 200: 'CreateCliTokenResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        'Creates a CLI token for the Airflow CLI. To learn more, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/call-mwaa-apis-cli.html">Creating an Apache Airflow CLI token</a>.',
      operationId: 'CreateCliToken',
    },
  })
