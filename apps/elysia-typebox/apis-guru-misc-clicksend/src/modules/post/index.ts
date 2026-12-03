import { Elysia, t } from 'elysia'
import { PostModel } from './model'

export const post = new Elysia()
  .get('/post/direct-mail/campaigns', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Direct Mail'],
      summary: 'List Direct Mail Campaigns',
      description: 'Get list of direct mail campaigns.',
      operationId: 'List Direct Mail Campaigns',
    },
  })
  .post('/post/direct-mail/campaigns/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.CalculateDirectMailCampaignPriceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Direct Mail'],
      summary: 'Calculate Direct Mail Campaign Price',
      description: 'Calculate direct mail campaign price.',
      operationId: 'Calculate Direct Mail Campaign Price',
    },
  })
  .post('/post/direct-mail/campaigns/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.CreateNewCampaignBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Direct Mail'],
      summary: 'Create New Campaign',
      description: 'Create new direct mail campaign.',
      operationId: 'Create New Campaign',
    },
  })
  .get('/post/direct-mail/locations/search/:country/?q=:query', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostModel.SearchLocationsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Direct Mail'],
      summary: 'Search Locations',
      operationId: 'Search Locations',
    },
  })
  .post('/post/letters/detect-address', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.DetectAddressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Address Detection'],
      summary: 'Detect Address',
      description:
        "The `detect-address` endpoint accepts either a letter in PDF format or an address string and attempts to convert it to a standard address format. Note that the PDF should be in standard address format, having the recipient's name and address listed at the top.\n\nThe endpoint accepts two types of data:\n1. A PDF file in `base64` encoding. In this case, submit the `base64`-encoded PDF file contents in the `content` field of the request body.\n2. An address string. In this case, submit the address in a string using the `address` field of the request body.",
      operationId: 'Detect Address',
    },
  })
  .get('/post/letters/history', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Get Post Letter History',
      operationId: 'Get Post Letter History',
    },
  })
  .get('/post/letters/history/export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostModel.ExportPostLetterHistoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Export Post Letter History',
      operationId: 'Export Post Letter History',
    },
  })
  .post('/post/letters/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.postPostLettersPriceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Calculate Price',
      operationId: 'postPostLettersPrice',
    },
  })
  .post('/post/letters/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.SendPostLetterBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Send Post Letter',
      description:
        "**Supported File Types**\nWe support `pdf`, `docx` and `doc` files. Contact us to add support for any other file type. If you're using `docx` or `doc` files, you'll need to convert the file first using our uploads endpoint with the querystring parameter `convert=post` e.g. `POST /uploads?convert=post`. This will return a URL to the converted pdf file that can be used in the `/post/letters/send` endpoint.\n\n**Letter File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a `pdf` document. For example, you might generate the `pdf` on your server.\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/post/letters/send` endpoint.",
      operationId: 'Send Post Letter',
    },
  })
  .get('/post/postcards/export?filename=:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostModel.ExportPostcardHistoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Postcards'],
      summary: 'Export Postcard History',
      operationId: 'Export Postcard History',
    },
  })
  .get('/post/postcards/history', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Postcards'],
      summary: 'Get Postcard History',
      operationId: 'Get Postcard History',
    },
  })
  .post('/post/postcards/price', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.CalculatePricingBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Postcards'],
      summary: 'Calculate Pricing',
      description:
        'For `file_urls` field. You can attach at least 1 and max of 2 PDF file urls.\n\n- Supply a single pdf with 2 pages (front and back)\n\n- Supply 2 urls to seperate PDFs',
      operationId: 'Calculate Pricing',
    },
  })
  .post('/post/postcards/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.SendPostcardBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Postcards'],
      summary: 'Send Postcard',
      description:
        "**Supported File Types**\nWe support PDF, docx and doc. Contact us to add support for any other file type. If you're using docx or doc files, you'll need to convert the file first using our uploads endpoint with the querystring parameter ?convert=post. e.g. POST /uploads?convert=post. This will return a URL to the converted pdf file that can be used in the /post/postcards/send endpoint.\n\n**Postcard File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a PDF document. For example, you might generate the pdf on your server.\n\nFor `file_urls` field. You can attach at least 1 and max of 2 PDF file urls.\n\n- Supply a single pdf with 2 pages (front and back)\n\n- Supply 2 urls to seperate PDFs\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/post/postcards/send` endpoint.",
      operationId: 'Send Postcard',
    },
  })
  .get('/post/return-addresses', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Get List of Post Return Addresses',
      operationId: 'Get List of Post Return Addresses',
    },
  })
  .post('/post/return-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: PostModel.CreateAPostReturnAddressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Create a Post Return Address',
      operationId: 'Create a Post Return Address',
    },
  })
  .get('/post/return-addresses/:return_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostModel.GetPostReturnAddressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Get Post Return Address',
      operationId: 'Get Post Return Address',
    },
  })
  .put('/post/return-addresses/:return_address_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PostModel.UpdatePostReturnAddressParams,
    body: PostModel.UpdatePostReturnAddressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Update Post Return Address',
      operationId: 'Update Post Return Address',
    },
  })
  .delete('/post/return-addresses/:return_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PostModel.DeletePostReturnAddressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Post Letter'],
      summary: 'Delete Post Return Address',
      operationId: 'Delete Post Return Address',
    },
  })
