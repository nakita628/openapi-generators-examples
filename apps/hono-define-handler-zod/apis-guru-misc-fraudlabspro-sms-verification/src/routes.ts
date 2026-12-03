import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getV1VerificationResultHandler = defineHandler({
  query: z.object({
    tran_id: z.string(),
    key: z.string(),
    format: z.enum(['json', 'xml']).exactOptional(),
    otp: z.string(),
  }),
})

export const postV1VerificationSendHandler = defineHandler({
  query: z.object({
    country_code: z.string().exactOptional(),
    format: z.enum(['json', 'xml']).exactOptional(),
    tel: z.string(),
    key: z.string(),
    mesg: z.string().exactOptional(),
  }),
})
