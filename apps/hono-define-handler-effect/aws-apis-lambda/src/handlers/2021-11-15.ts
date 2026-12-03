import { Hono } from 'hono'
import { post20211115FunctionsFunctionNameResponseStreamingInvocationsHandler } from '../routes'

export const _20211115Handler = new Hono().post(
  '/2021-11-15/functions/:FunctionName/response-streaming-invocations',
  post20211115FunctionsFunctionNameResponseStreamingInvocationsHandler(
    async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
  ),
)
