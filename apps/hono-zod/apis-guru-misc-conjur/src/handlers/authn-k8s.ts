import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountNameSchema } from '../components'

export const authnK8sHandler = new Hono()
  .post(
    '/authn-k8s/:service_id/inject_client_cert',
    sValidator('param', z.object({ service_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
        'host-id-prefix': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn-k8s/:service_id/:account/:login/authenticate',
    sValidator(
      'param',
      z.object({
        service_id: z.string(),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
        'accept-encoding': z
          .enum(['application/json', 'base64'])
          .default('application/json')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
