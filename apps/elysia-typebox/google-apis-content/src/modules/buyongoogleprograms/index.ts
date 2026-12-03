import { Elysia, t } from 'elysia'
import {
  ActivateBuyOnGoogleProgramRequestSchema,
  BuyOnGoogleProgramStatusSchema,
  OnboardBuyOnGoogleProgramRequestSchema,
  PauseBuyOnGoogleProgramRequestSchema,
  RequestReviewBuyOnGoogleProgramRequestSchema,
} from '../../components/schemas'
import { BuyongoogleprogramsModel } from './model'

export const buyongoogleprograms = new Elysia()
  .model({
    ActivateBuyOnGoogleProgramRequest: ActivateBuyOnGoogleProgramRequestSchema,
    BuyOnGoogleProgramStatus: BuyOnGoogleProgramStatusSchema,
    OnboardBuyOnGoogleProgramRequest: OnboardBuyOnGoogleProgramRequestSchema,
    PauseBuyOnGoogleProgramRequest: PauseBuyOnGoogleProgramRequestSchema,
    RequestReviewBuyOnGoogleProgramRequest: RequestReviewBuyOnGoogleProgramRequestSchema,
  })
  .get('/:cssGroupId/buyongoogleprograms/:regionCode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BuyongoogleprogramsModel.contentBuyongoogleprogramsGetParams,
    query: BuyongoogleprogramsModel.contentBuyongoogleprogramsGetQuery,
    response: { 200: 'BuyOnGoogleProgramStatus' },
    detail: {
      tags: ['buyongoogleprograms'],
      description: 'Retrieves a status of the BoG program for your Merchant Center account.',
      operationId: 'content.buyongoogleprograms.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .patch('/:cssGroupId/buyongoogleprograms/:regionCode', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BuyongoogleprogramsModel.contentBuyongoogleprogramsPatchParams,
    query: BuyongoogleprogramsModel.contentBuyongoogleprogramsPatchQuery,
    body: 'BuyOnGoogleProgramStatus',
    response: { 200: 'BuyOnGoogleProgramStatus' },
    detail: {
      tags: ['buyongoogleprograms'],
      description: 'Updates the status of the BoG program for your Merchant Center account.',
      operationId: 'content.buyongoogleprograms.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/buyongoogleprograms/:regionCode/activate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BuyongoogleprogramsModel.contentBuyongoogleprogramsActivateParams,
    query: BuyongoogleprogramsModel.contentBuyongoogleprogramsActivateQuery,
    body: 'ActivateBuyOnGoogleProgramRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['buyongoogleprograms'],
      description:
        'Reactivates the BoG program in your Merchant Center account. Moves the program to the active state when allowed, for example, when paused. This method is only available to selected merchants.',
      operationId: 'content.buyongoogleprograms.activate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/buyongoogleprograms/:regionCode/onboard', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BuyongoogleprogramsModel.contentBuyongoogleprogramsOnboardParams,
    query: BuyongoogleprogramsModel.contentBuyongoogleprogramsOnboardQuery,
    body: 'OnboardBuyOnGoogleProgramRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['buyongoogleprograms'],
      description:
        'Onboards the BoG program in your Merchant Center account. By using this method, you agree to the [Terms of Service](https://merchants.google.com/mc/termsofservice/transactions/US/latest). Calling this method is only possible if the authenticated account is the same as the merchant id in the request. Calling this method multiple times will only accept Terms of Service if the latest version is not currently signed.',
      operationId: 'content.buyongoogleprograms.onboard',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/buyongoogleprograms/:regionCode/pause', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BuyongoogleprogramsModel.contentBuyongoogleprogramsPauseParams,
    query: BuyongoogleprogramsModel.contentBuyongoogleprogramsPauseQuery,
    body: 'PauseBuyOnGoogleProgramRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['buyongoogleprograms'],
      description:
        'Pauses the BoG program in your Merchant Center account. This method is only available to selected merchants.',
      operationId: 'content.buyongoogleprograms.pause',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post(
    '/:cssGroupId/buyongoogleprograms/:regionCode/requestreview',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: BuyongoogleprogramsModel.contentBuyongoogleprogramsRequestreviewParams,
      query: BuyongoogleprogramsModel.contentBuyongoogleprogramsRequestreviewQuery,
      body: 'RequestReviewBuyOnGoogleProgramRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['buyongoogleprograms'],
        description:
          'Requests review and then activates the BoG program in your Merchant Center account for the first time. Moves the program to the REVIEW_PENDING state. This method is only available to selected merchants.',
        operationId: 'content.buyongoogleprograms.requestreview',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/content'],
            Oauth2c: ['https://www.googleapis.com/auth/content'],
          },
        ],
      },
    },
  )
