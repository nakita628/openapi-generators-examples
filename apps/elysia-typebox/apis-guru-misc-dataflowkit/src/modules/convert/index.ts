import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  InitialCookieSchema,
  Url2pdfrequestSchema,
  Url2screenshotrequestSchema,
} from '../../components/schemas'
import { ConvertModel } from './model'

export const convert = new Elysia()
  .model({
    Action: ActionSchema,
    InitialCookie: InitialCookieSchema,
    Url2pdfrequest: Url2pdfrequestSchema,
    Url2screenshotrequest: Url2screenshotrequestSchema,
  })
  .post('/convert/url/pdf', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Url2pdfrequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['url-to-pdf'],
      summary: 'Save web page as PDF',
      description:
        'Automate URL to PDF Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to render web pages to PDF using Headless Chrome.\n\nGet resulted PDF even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before saving a web page to PDF, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-pdf](https://dataflowkit.com/url-to-pdf)',
      operationId: 'url-to-pdf',
    },
  })
  .post('/convert/url/screenshot', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Url2screenshotrequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['url-to-screenshot'],
      summary: 'Capture web page Screenshots.',
      description:
        'Automate URL to Screenshot Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to convert web pages to screenshots using Headless Chrome.\n\nGet resulted pictures in JPG or PNG formats even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before capturing a web page, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-screenshot](https://dataflowkit.com/url-to-screenshot)',
      operationId: 'url-to-screenshot',
    },
  })
