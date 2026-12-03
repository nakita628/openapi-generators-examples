import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
  NavigationViewSchema,
} from '../../components/schemas'
import { NavigationViewsModel } from './model'

export const navigationViews = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    NavigationView: NavigationViewSchema,
  })
  .get('/navigation_views', () => { throw new Error('Not implemented') }, {
    response: { 200: NavigationViewsModel.getNavigationViewsResponse200 },
    detail: {
      tags: ['navigation_views'],
      summary: 'Get all navigation views',
      description:
        'Fetch all configured custom navigation views for the current user.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      operationId: 'get-navigation-views',
    },
  })
  .post('/navigation_views', ({ body }) => { throw new Error('Not implemented') }, {
    body: NavigationViewsModel.addNavigationViewBody,
    response: { 200: NavigationViewsModel.addNavigationViewResponse200, 400: 'CodedError' },
    detail: {
      tags: ['navigation_views'],
      summary: 'Add a navigation view',
      description:
        'Adds a new custom left sidebar navigation view configuration\nfor the current user.\n\nThis can be used both to configure built-in navigation views,\nor to add new navigation views.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      operationId: 'add-navigation-view',
    },
  })
  .delete('/navigation_views/:fragment', ({ params }) => { throw new Error('Not implemented') }, {
    params: NavigationViewsModel.removeNavigationViewParams,
    response: { 200: 'JsonSuccess', 404: NavigationViewsModel.removeNavigationViewResponse404 },
    detail: {
      tags: ['navigation_views'],
      summary: 'Remove a navigation view',
      description:
        'Remove a navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
      operationId: 'remove-navigation-view',
    },
  })
  .patch('/navigation_views/:fragment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NavigationViewsModel.editNavigationViewParams,
    body: NavigationViewsModel.editNavigationViewBody,
    response: {
      200: NavigationViewsModel.editNavigationViewResponse200,
      400: NavigationViewsModel.editNavigationViewResponse400,
      404: NavigationViewsModel.editNavigationViewResponse404,
    },
    detail: {
      tags: ['navigation_views'],
      summary: 'Update the navigation view',
      description:
        "Update the details of an existing configured navigation view,\nsuch as its name or whether it's pinned.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
      operationId: 'edit-navigation-view',
    },
  })
