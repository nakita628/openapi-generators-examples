import { t } from 'elysia'

export const ParametersCancelAfterHeaderParamsSchema = t.String({ example: '5m' })

export const ParametersPreferHeaderParamsSchema = t.String({
  pattern: '^wait(=([1-9]|[1-9][0-9]|60))?$',
  example: 'wait=5',
})
