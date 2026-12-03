import { Hono } from 'hono'
import {
  postEndpointsEndpointNameInvocationsHandler,
  postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationHandler,
} from '../routes'

export const endpointsHandler = new Hono()
  .post(
    '/endpoints/:EndpointName/invocations',
    postEndpointsEndpointNameInvocationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/:EndpointName/async-invocations#X-Amzn-SageMaker-InputLocation',
    postEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
