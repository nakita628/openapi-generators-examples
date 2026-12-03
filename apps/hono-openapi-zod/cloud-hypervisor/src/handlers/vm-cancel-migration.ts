import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vmCancelMigrationHandler = new Hono().put(
  '/vm.cancel-migration',
  describeRoute({
    summary: 'Cancel an ongoing VM migration',
    description:
      'Requests the cancellation of an ongoing migration on a best effort basis. A successful response only indicates that the request was accepted, not that the migration was actually cancelled: The migration may have progressed too far to be stopped. The actual outcome must be observed externally via the event monitor.\n',
    responses: {
      '204': { description: 'The cancellation request was successfully submitted.' },
      '500': {
        description:
          'The cancellation request could not be submitted because there is no ongoing migration.',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
