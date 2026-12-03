import { Elysia, t } from 'elysia'
import { ArchiveFilesModel } from './model'

export const archiveFiles = new Elysia().get('/archive_files', ({ query }) => { throw new Error('Not implemented') }, {
  query: ArchiveFilesModel.listArchivedFilesQuery,
  response: { 200: ArchiveFilesModel.listArchivedFilesResponse200, 400: t.Void() },
  detail: {
    tags: ['Cloud Recording'],
    summary: 'List archived files',
    description:
      'Zoom’s [archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) allows account administrators to set up an automated mechanism to record, collect and archive meeting data to a 3rd party platform of their choice and hence, satisfy FINRA and/ or other compliance requirements.<br><br>\nUse this API to retrieve archived meeting or webinar files of an account.\n\n**Scope:** `recording:read:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br><br>\n**Prerequisites:** <br>\n* Enable cloud recording.\n* Follow the [enablement process](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data#h_01ENPBD3WR68D7FAKTBY92SG45) to access the archiving feature.',
    operationId: 'listArchivedFiles',
  },
})
