import { Elysia } from 'elysia'
import {
  BaseF3FilingSchema,
  BaseF3FilingPageSchema,
  BaseF3PFilingSchema,
  BaseF3PFilingPageSchema,
  BaseF3XFilingSchema,
  BaseF3XFilingPageSchema,
  EFilingsSchema,
  EFilingsPageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { EfileModel } from './model'

export const efile = new Elysia()
  .model({
    BaseF3Filing: BaseF3FilingSchema,
    BaseF3FilingPage: BaseF3FilingPageSchema,
    BaseF3PFiling: BaseF3PFilingSchema,
    BaseF3PFilingPage: BaseF3PFilingPageSchema,
    BaseF3XFiling: BaseF3XFilingSchema,
    BaseF3XFilingPage: BaseF3XFilingPageSchema,
    EFilings: EFilingsSchema,
    EFilingsPage: EFilingsPageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/efile/filings', ({ query }) => { throw new Error('Not implemented') }, {
    query: EfileModel.getEfileFilingsQuery,
    response: { default: 'EFilingsPage' },
    detail: {
      tags: ['efiling'],
      description:
        'Basic information about electronic files coming into the FEC, posted as they are received.',
      operationId: 'getEfileFilings',
    },
  })
  .get('/efile/reports/house-senate', ({ query }) => { throw new Error('Not implemented') }, {
    query: EfileModel.getEfileReportsHouseSenateQuery,
    response: { default: 'BaseF3FilingPage' },
    detail: {
      tags: ['efiling'],
      description:
        '\nKey financial data reported periodically by committees as they are reported. This feed includes summary\ninformation from the the House F3 reports, the presidential F3p reports and the PAC and party\nF3x reports.\n\nGenerally, committees file reports on a quarterly or monthly basis, but\nsome must also submit a report 12 days before primary elections. Therefore, during the primary\nseason, the period covered by this file may be different for different committees. These totals\nalso incorporate any changes made by committees, if any report covering the period is amended.\n\nDISCLAIMER: The field labels contained within this resource are subject to change.  We are attempting to succinctly\nlabel these fields while conveying clear meaning to ensure accessibility for all users.\n',
      operationId: 'getEfileReportsHouseSenate',
    },
  })
  .get('/efile/reports/pac-party', ({ query }) => { throw new Error('Not implemented') }, {
    query: EfileModel.getEfileReportsPacPartyQuery,
    response: { default: 'BaseF3XFilingPage' },
    detail: {
      tags: ['efiling'],
      description:
        '\nKey financial data reported periodically by committees as they are reported. This feed includes summary\ninformation from the the House F3 reports, the presidential F3p reports and the PAC and party\nF3x reports.\n\nGenerally, committees file reports on a quarterly or monthly basis, but\nsome must also submit a report 12 days before primary elections. Therefore, during the primary\nseason, the period covered by this file may be different for different committees. These totals\nalso incorporate any changes made by committees, if any report covering the period is amended.\n\nDISCLAIMER: The field labels contained within this resource are subject to change.  We are attempting to succinctly\nlabel these fields while conveying clear meaning to ensure accessibility for all users.\n',
      operationId: 'getEfileReportsPacParty',
    },
  })
  .get('/efile/reports/presidential', ({ query }) => { throw new Error('Not implemented') }, {
    query: EfileModel.getEfileReportsPresidentialQuery,
    response: { default: 'BaseF3PFilingPage' },
    detail: {
      tags: ['efiling'],
      description:
        '\nKey financial data reported periodically by committees as they are reported. This feed includes summary\ninformation from the the House F3 reports, the presidential F3p reports and the PAC and party\nF3x reports.\n\nGenerally, committees file reports on a quarterly or monthly basis, but\nsome must also submit a report 12 days before primary elections. Therefore, during the primary\nseason, the period covered by this file may be different for different committees. These totals\nalso incorporate any changes made by committees, if any report covering the period is amended.\n\nDISCLAIMER: The field labels contained within this resource are subject to change.  We are attempting to succinctly\nlabel these fields while conveying clear meaning to ensure accessibility for all users.\n',
      operationId: 'getEfileReportsPresidential',
    },
  })
