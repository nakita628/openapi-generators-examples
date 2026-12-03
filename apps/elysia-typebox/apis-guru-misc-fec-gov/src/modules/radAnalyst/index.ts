import { Elysia } from 'elysia'
import { OffsetInfoSchema, RadAnalystSchema, RadAnalystPageSchema } from '../../components/schemas'
import { RadAnalystModel } from './model'

export const radAnalyst = new Elysia()
  .model({
    OffsetInfo: OffsetInfoSchema,
    RadAnalyst: RadAnalystSchema,
    RadAnalystPage: RadAnalystPageSchema,
  })
  .get('/rad-analyst', ({ query }) => { throw new Error('Not implemented') }, {
    query: RadAnalystModel.getRadAnalystQuery,
    response: { default: 'RadAnalystPage' },
    detail: {
      tags: ['filer resources'],
      description:
        '\nUse this endpoint to look up the RAD Analyst for a committee.\n\nThe mission of the Reports Analysis Division (RAD) is to ensure that\ncampaigns and political committees file timely and accurate reports that fully disclose\ntheir financial activities.  RAD is responsible for reviewing statements and financial\nreports filed by political committees participating in federal elections, providing\nassistance and guidance to the committees to properly file their reports, and for taking\nappropriate action to ensure compliance with the Federal Election Campaign Act (FECA).\n',
      operationId: 'getRadAnalyst',
    },
  })
