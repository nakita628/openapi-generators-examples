import { Elysia } from 'elysia'
import { RoutesSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Routes: RoutesSchema })
  .get('/', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: RootModel.GetRoutesHeaders,
    response: { 200: 'Routes' },
    detail: {
      tags: ['Routes', 'System information endpoints'],
      summary: 'List all top level routes',
      description:
        'Retrieves all the top level routes for the InfluxDB API.\n\n#### Limitations\n\n- Only returns top level routes--for example, the response contains\n`"tasks":"/api/v2/tasks"`, and doesn\'t contain resource-specific routes\nfor tasks (`/api/v2/tasks/TASK_ID/...`).\n',
      operationId: 'GetRoutes',
    },
  })
