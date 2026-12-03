import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getV1VerificationResultHandler = defineHandler({
  query: v.object({
    tran_id: v.string(),
    key: v.string(),
    format: v.optional(v.picklist(['json', 'xml'])),
    otp: v.string(),
  }),
})

export const postV1VerificationSendHandler = defineHandler({
  query: v.object({
    country_code: v.optional(v.string()),
    format: v.optional(v.picklist(['json', 'xml'])),
    tel: v.string(),
    key: v.string(),
    mesg: v.optional(v.string()),
  }),
})
