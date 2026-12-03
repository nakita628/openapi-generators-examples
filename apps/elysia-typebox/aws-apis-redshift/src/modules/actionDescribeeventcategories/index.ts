import { Elysia, t } from 'elysia'
import { ActionDescribeeventcategoriesModel } from './model'

export const actionDescribeeventcategories = new Elysia()
  .get('/#Action=DescribeEventCategories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventcategoriesModel.GET_DescribeEventCategoriesQuery,
    headers: ActionDescribeeventcategoriesModel.GET_DescribeEventCategoriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Displays a list of event categories for all event source types, or for a specified source type. For a list of the event categories and source types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-event-notifications.html">Amazon Redshift Event Notifications</a>.',
      operationId: 'GET_DescribeEventCategories',
    },
  })
  .post('/#Action=DescribeEventCategories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventcategoriesModel.POST_DescribeEventCategoriesQuery,
    headers: ActionDescribeeventcategoriesModel.POST_DescribeEventCategoriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Displays a list of event categories for all event source types, or for a specified source type. For a list of the event categories and source types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-event-notifications.html">Amazon Redshift Event Notifications</a>.',
      operationId: 'POST_DescribeEventCategories',
    },
  })
