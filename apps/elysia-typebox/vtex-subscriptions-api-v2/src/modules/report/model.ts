import { t, type UnwrapSchema } from 'elysia'

export const ReportModel = {
  GetreportstatusbyIDParams: t.Object({ reportId: t.String() }),
  GetreportstatusbyIDHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RequestreportbydateQuery: t.Object({
    requesterEmail: t.String({ example: 'user@vtex.com.br' }),
    beginDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20190101,
    }),
    endDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20190701,
    }),
  }),
  RequestreportbydateHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RequestreportbyStatusQuery: t.Object({
    requesterEmail: t.String({ example: 'user@vtex.com.br' }),
    status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  RequestreportbyStatusHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RequestreportbyorderdateQuery: t.Object({
    requesterEmail: t.String({ example: 'user@vtex.com.br' }),
    beginDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20190101,
    }),
    endDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20190701,
    }),
  }),
  RequestreportbyorderdateHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RequestreportbyscheduleQuery: t.Object({
    requesterEmail: t.String({ example: 'user@vtex.com.br' }),
    beginDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20190101,
    }),
    endDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20190701,
    }),
  }),
  RequestreportbyscheduleHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RequestreportbyupdateQuery: t.Object({
    requesterEmail: t.String({ example: 'user@vtex.com.br' }),
    beginDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20190101,
    }),
    endDate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 20190701,
    }),
  }),
  RequestreportbyupdateHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type ReportModel = { [k in keyof typeof ReportModel]: UnwrapSchema<(typeof ReportModel)[k]> }
