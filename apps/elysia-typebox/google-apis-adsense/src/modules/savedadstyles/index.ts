import { Elysia } from 'elysia'
import { AdStyleSchema, SavedAdStyleSchema, SavedAdStylesSchema } from '../../components/schemas'
import { SavedadstylesModel } from './model'

export const savedadstyles = new Elysia()
  .model({
    AdStyle: AdStyleSchema,
    SavedAdStyle: SavedAdStyleSchema,
    SavedAdStyles: SavedAdStylesSchema,
  })
  .get('/savedadstyles', ({ query }) => { throw new Error('Not implemented') }, {
    query: SavedadstylesModel.adsenseSavedadstylesListQuery,
    response: { 200: 'SavedAdStyles' },
    detail: {
      tags: ['savedadstyles'],
      description: "List all saved ad styles in the user's account.",
      operationId: 'adsense.savedadstyles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/savedadstyles/:savedAdStyleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SavedadstylesModel.adsenseSavedadstylesGetParams,
    query: SavedadstylesModel.adsenseSavedadstylesGetQuery,
    response: { 200: 'SavedAdStyle' },
    detail: {
      tags: ['savedadstyles'],
      description: "Get a specific saved ad style from the user's account.",
      operationId: 'adsense.savedadstyles.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
