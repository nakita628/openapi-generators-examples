import { Hono } from 'hono'
import { postViolationsVerificationStateViolationIdHandler } from '../routes'

export const violationsHandler = new Hono().post(
  '/violations/verification-state/:violationId',
  postViolationsVerificationStateViolationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
)
