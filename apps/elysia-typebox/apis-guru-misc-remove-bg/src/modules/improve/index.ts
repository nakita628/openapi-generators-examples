import { Elysia, t } from 'elysia'
import { ImprovementProgramJsonSchema } from '../../components/schemas'
import { ImproveModel } from './model'

export const improve = new Elysia()
  .model({ ImprovementProgramJson: ImprovementProgramJsonSchema })
  .post('/improve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImprovementProgramJson',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Improvement Program'],
      description:
        'Submit an image to the remove.bg Improvement program\n* Contribute an image that remove.bg is currently not able to remove the background from properly\n* Help us make remove.bg better\n* Get better results for similiar images in the future\n\nNotes:\n  * By submitting images through the API you agree to the <a target="_blank" rel="noopener" href="/ipc">Improvement Program Conditions</a>\n  * File size: up to 12MB\n  * up to 100 files per day. <br> Higher Rate Limits are available for Enterprise customers <a href="/support/contact?subject=Improvement+Program+Rate+Limit">upon request</a>.\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n\nPlease note that submissions are used on a best-effort basis and the extent of expected improvement varies depending on many factors, including the number of provided images, their complexity and visual similarity. Improvements usually take several weeks to become effective.\n',
      operationId: 'postImprove',
    },
  })
