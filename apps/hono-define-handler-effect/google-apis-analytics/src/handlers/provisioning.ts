import { Hono } from 'hono'
import {
  postProvisioningCreateAccountTicketHandler,
  postProvisioningCreateAccountTreeHandler,
} from '../routes'

export const provisioningHandler = new Hono()
  .post(
    '/provisioning/createAccountTicket',
    postProvisioningCreateAccountTicketHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/provisioning/createAccountTree',
    postProvisioningCreateAccountTreeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
