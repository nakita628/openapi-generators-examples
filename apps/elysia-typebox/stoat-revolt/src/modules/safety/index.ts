import { Elysia, t } from 'elysia'
import {
  ContentReportReasonSchema,
  DataReportContentSchema,
  ErrorSchema,
  ReportedContentSchema,
  UserReportReasonSchema,
} from '../../components/schemas'
import { SafetyModel } from './model'

export const safety = new Elysia()
  .model({
    ContentReportReason: ContentReportReasonSchema,
    DataReportContent: DataReportContentSchema,
    Error: ErrorSchema,
    ReportedContent: ReportedContentSchema,
    UserReportReason: UserReportReasonSchema,
  })
  .post('/safety/report', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataReportContent',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['User Safety'],
      summary: 'Report Content',
      description: 'Report a piece of content to the moderation team.',
      operationId: 'report_content_report_content',
      security: [{ 'Session Token': [] }],
    },
  })
