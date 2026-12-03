import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HtmlPartSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
} from '../components'

const t = initTRPC.create()

export const ActionUpdateTemplateRouter = t.router({
  getActionUpdateTemplate: t.procedure
    .input(
      type({
        Template: type({
          TemplateName: type(TemplateNameSchema).and(
            type('unknown').describe(
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
            ),
          ),
          'SubjectPart?': type(SubjectPartSchema).and(
            type('unknown').describe('The subject line of the email.'),
          ),
          'TextPart?': type(TextPartSchema).and(
            type('unknown').describe(
              'The email body that will be visible to recipients whose email clients do not display HTML.',
            ),
          ),
          'HtmlPart?': type(HtmlPartSchema).and(
            type('unknown').describe('The HTML body of the email.'),
          ),
        }).describe(
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
        ),
        Action: "'UpdateTemplate'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateTemplate: t.procedure
    .input(type({ Action: "'UpdateTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
