import { Elysia } from 'elysia'
import {
  OnboardingThemeSchema,
  OnboardingThemesSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { ThemesModel } from './model'

export const themes = new Elysia()
  .model({
    OnboardingTheme: OnboardingThemeSchema,
    OnboardingThemes: OnboardingThemesSchema,
    ServiceError: ServiceErrorSchema,
  })
  .get('/themes', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'OnboardingThemes',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Hosted Onboarding'],
      summary: 'Get a list of hosted onboarding page themes',
      description:
        'Returns a list of hosted onboarding page themes.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-themes',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/themes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThemesModel.getThemesIdParams,
    response: {
      200: 'OnboardingTheme',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Hosted Onboarding'],
      summary: 'Get an onboarding link theme',
      description:
        'Returns the details of the theme identified in the path.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-themes-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
