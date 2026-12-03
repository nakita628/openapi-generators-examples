import { Elysia, t } from 'elysia'
import { PublicModel } from './model'

export const publicModule = new Elysia().get('/public/interstitial', ({ query }) => { throw new Error('Not implemented') }, {
  query: PublicModel.GetPublicInterstitialQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: ['Miscellaneous'],
    summary: 'Returns the markup for the interstitial page',
    description:
      "The Clerk interstitial endpoint serves an html page that loads clerk.js in order to check the user's authentication state.\nIt is used by Clerk SDKs when the user's authentication state cannot be immediately determined.",
    operationId: 'GetPublicInterstitial',
  },
})
