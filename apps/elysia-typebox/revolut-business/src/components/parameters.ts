import { t } from 'elysia'
import { PageTokenSchema } from './schemas'

export const PageTokenParamsSchema = PageTokenSchema

export const AuthorizationParamsSchema = t.String({
  example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
})

export const RevolutApiTimestampParamsSchema = t.String({ example: '1783616701644' })

export const RevolutApiSignatureParamsSchema = t.String({
  example:
    'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
})
