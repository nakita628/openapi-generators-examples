import { Elysia, t } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { FeedsModel } from './model'

export const feeds = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .get('/feeds', ({ query }) => { throw new Error('Not implemented') }, {
    query: FeedsModel.getAllExternalFeedsQuery,
    response: {
      200: FeedsModel.getAllExternalFeedsResponse200,
      400: FeedsModel.getAllExternalFeedsResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['External Feeds'],
      summary: 'Get all external feeds',
      description:
        'Retrieves all external feeds from your Brevo account with filtering and pagination.\n\n**Use this to:**\n- Get an overview of all external data feeds\n- Find feeds by name using search functionality\n- Filter feeds by creation date range\n- Browse feeds by authentication type\n- Monitor feed library organization and usage\n\n**Key information returned:**\n- Feed details (UUID, name, URL, authentication type)\n- Feed configuration and settings\n- Creation and modification timestamps\n- Feed status and error information\n- Authentication and header configurations\n\n**Important considerations:**\n- External feeds enable dynamic content in email campaigns\n- Feeds must be accessible from Brevo servers\n- Authentication credentials are securely stored\n- Feed performance affects campaign delivery\n- Use pagination for accounts with many feeds\n- Date range filtering limited to 30 days maximum\n- Search functionality works on feed name matching\n- Internal feeds are system-managed and cannot be modified\n',
      operationId: 'getAllExternalFeeds',
    },
  })
  .post('/feeds', ({ body }) => { throw new Error('Not implemented') }, {
    body: FeedsModel.createExternalFeedBody,
    response: {
      201: FeedsModel.createExternalFeedResponse201,
      400: FeedsModel.createExternalFeedResponse400,
    },
    detail: {
      tags: ['External Feeds'],
      summary: 'Create external feed',
      description:
        'Creates a new external feed for dynamic content in email campaigns.\n\n**Use this to:**\n- Set up external data sources for dynamic content\n- Configure authentication for protected feeds\n- Enable real-time content updates in campaigns\n- Establish connections to product catalogs, blogs, or APIs\n\n**Key information returned:**\n- Created feed UUID for reference in campaigns\n- Success confirmation\n\n**Important considerations:**\n- Feed URL must be accessible from Brevo infrastructure\n- Authentication credentials are securely encrypted\n- Test feed accessibility before campaign use\n- Consider feed response time for campaign performance\n- Monitor feed reliability and uptime\n- Use caching for frequently accessed feeds\n- Maximum 5 retry attempts allowed for failed requests\n- Custom headers support for API integration requirements\n',
      operationId: 'createExternalFeed',
    },
  })
  .get('/feeds/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getExternalFeedByUUIDParams,
    response: {
      200: FeedsModel.getExternalFeedByUUIDResponse200,
      400: FeedsModel.getExternalFeedByUUIDResponse400,
      404: FeedsModel.getExternalFeedByUUIDResponse404,
    },
    detail: {
      tags: ['External Feeds'],
      summary: 'Get external feed details',
      description:
        'Retrieves details of a specific external feed by its UUID.\n\n**Use this to:**\n- Get complete configuration of an external feed\n- Check feed authentication settings\n- Review feed personalization options\n- Verify feed URL and parameters\n- Monitor feed modification history\n\n**Key information returned:**\n- Complete feed configuration and settings\n- Authentication credentials and headers\n- Personalization and fallback settings\n- Creation and modification timestamps\n- Cache and retry configurations\n\n**Important considerations:**\n- UUID must exist in your account\n- Provides complete feed information for troubleshooting\n- Essential before making modifications\n- Shows current feed health status\n- Useful for debugging feed issues\n',
      operationId: 'getExternalFeedByUUID',
    },
  })
  .put('/feeds/:uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.updateExternalFeedParams,
    body: FeedsModel.updateExternalFeedBody,
    response: {
      204: t.Void(),
      400: FeedsModel.updateExternalFeedResponse400,
      404: FeedsModel.updateExternalFeedResponse404,
    },
    detail: {
      tags: ['External Feeds'],
      summary: 'Update external feed',
      description:
        'Updates configuration of an existing external feed.\n\n**Use this to:**\n- Update feed URLs when data sources change\n- Modify authentication credentials\n- Change cache and retry settings\n- Update custom headers\n- Rename feeds for better organization\n\n**Key information returned:**\n- Success confirmation message\n\n**Important considerations:**\n- Only provided fields will be updated\n- Feed UUID must exist in your account\n- Authentication changes require verification\n- URL changes should be tested before campaign use\n- Monitor campaigns using this feed after updates\n',
      operationId: 'updateExternalFeed',
    },
  })
  .delete('/feeds/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.deleteExternalFeedParams,
    response: {
      204: t.Void(),
      400: FeedsModel.deleteExternalFeedResponse400,
      404: FeedsModel.deleteExternalFeedResponse404,
    },
    detail: {
      tags: ['External Feeds'],
      summary: 'Delete external feed',
      description:
        'Deletes an external feed from your Brevo account.\n\n**Use this to:**\n- Remove external feeds that are no longer needed\n- Clean up unused data sources\n- Remove test or outdated feeds\n- Maintain organized feed library\n\n**Key information returned:**\n- Success confirmation message\n\n**Important considerations:**\n- This action is PERMANENT and cannot be undone\n- Feed configuration and history will be lost\n- Check if feed is used in active campaigns before deletion\n- Remove feed references from email templates\n- Consider deactivating instead of deleting if unsure\n',
      operationId: 'deleteExternalFeed',
    },
  })
