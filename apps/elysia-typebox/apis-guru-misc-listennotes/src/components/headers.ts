import { t } from 'elysia'

export const XListenAPIFreeQuotaHeaderSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [25000],
})

export const XListenAPINextBillingDateHeaderSchema = t.Date({
  examples: ['2020-04-26T17:27:33.110641+00:00'],
})

export const XListenAPIUsageHeaderSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [19231],
})

export const XListenAPILatencySecondsHeaderSchema = t.Number({ examples: [0.056] })
