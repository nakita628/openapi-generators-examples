import { Elysia } from 'elysia'
import { AboutSchema, UserSchema } from '../../components/schemas'
import { AboutModel } from './model'

export const about = new Elysia()
  .model({ About: AboutSchema, User: UserSchema })
  .get('/about', ({ query }) => { throw new Error('Not implemented') }, {
    query: AboutModel.driveAboutGetQuery,
    response: { 200: 'About' },
    detail: {
      tags: ['about'],
      description: "Gets information about the user, the user's Drive, and system capabilities.",
      operationId: 'drive.about.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/drive'],
          Oauth2c: ['https://www.googleapis.com/auth/drive'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.file'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
        },
      ],
    },
  })
