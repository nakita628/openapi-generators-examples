import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  PortfolioAddItemRequestSchema,
  PortfolioCompactSchema,
  PortfolioMembershipCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  ProjectCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const portfoliosHandler = new Hono()
  .get(
    '/portfolios',
    describeRoute({
      description:
        'Returns a list of the portfolios in compact representation that are owned by the current API user.',
      operationId: 'getPortfolios',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(PortfolioCompactSchema) }))),
            },
          },
          description: 'Successfully retrieved portfolios.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get multiple portfolios',
      tags: ['Portfolios'],
    }),
    validator(
      'query',
      v.object({
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        opt_fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(v.string()),
        workspace: v.string(),
        owner: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios',
    describeRoute({
      description:
        'Creates a new portfolio in the given workspace with the supplied name.\n\nNote that portfolios created in the Asana UI may have some state\n(like the “Priority” custom field) which is automatically added\nto the portfolio when it is created. Portfolios created via our\nAPI will *not* be created with the same initial state to allow\nintegrations to create their own starting state on a portfolio.',
      operationId: 'createPortfolio',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PortfolioResponseSchema }))),
            },
          },
          description: 'Successfully created portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a portfolio',
      tags: ['Portfolios'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: PortfolioRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid',
    describeRoute({
      description: 'Returns the complete portfolio record for a single portfolio.',
      operationId: 'getPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PortfolioResponseSchema }))),
            },
          },
          description: 'Successfully retrieved the requested portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a portfolio',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/portfolios/:portfolio_gid',
    describeRoute({
      description:
        'An existing portfolio can be updated by making a PUT request on the URL for\nthat portfolio. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated portfolio record.',
      operationId: 'updatePortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PortfolioResponseSchema }))),
            },
          },
          description: 'Successfully updated the portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Update a portfolio',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: PortfolioRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/portfolios/:portfolio_gid',
    describeRoute({
      description:
        'An existing portfolio can be deleted by making a DELETE request on\nthe URL for that portfolio.\n\nReturns an empty data record.',
      operationId: 'deletePortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
            },
          },
          description: 'Successfully deleted the specified portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Delete a portfolio',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addCustomFieldSetting',
    describeRoute({
      description:
        'Custom fields are associated with portfolios by way of custom field settings.  This method creates a setting for the portfolio.',
      operationId: 'addCustomFieldSettingForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: CustomFieldSettingResponseSchema }))),
            },
          },
          description: 'Successfully added the custom field to the portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add a custom field to a portfolio',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: AddCustomFieldSettingRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addItem',
    describeRoute({
      description: 'Add an item to a portfolio.\nReturns an empty data block.',
      operationId: 'addItemForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
            },
          },
          description: 'Successfully added the item to the portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add a portfolio item',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: PortfolioAddItemRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/addMembers',
    describeRoute({
      description:
        'Adds the specified list of users as members of the portfolio.\nReturns the updated portfolio record.',
      operationId: 'addMembersForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PortfolioResponseSchema }))),
            },
          },
          description: 'Successfully added members to the portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add users to a portfolio',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: AddMembersRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid/custom_field_settings',
    describeRoute({
      description:
        'Returns a list of all of the custom fields settings on a portfolio, in compact form.',
      operationId: 'getCustomFieldSettingsForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ data: v.array(CustomFieldSettingResponseSchema) })),
              ),
            },
          },
          description: 'Successfully retrieved custom field settings objects for a portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: "Get a portfolio's custom fields",
      tags: ['Custom field settings'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid/items',
    describeRoute({
      description: 'Get a list of the items in compact form in a portfolio.',
      operationId: 'getItemsForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(ProjectCompactSchema) }))),
            },
          },
          description: "Successfully retrieved the requested portfolio's items.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get portfolio items',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portfolios/:portfolio_gid/portfolio_memberships',
    describeRoute({
      description: 'Returns the compact portfolio membership records for the portfolio.',
      operationId: 'getPortfolioMembershipsForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ data: v.array(PortfolioMembershipCompactSchema) })),
              ),
            },
          },
          description: "Successfully retrieved the requested portfolio's memberships.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get memberships from a portfolio',
      tags: ['Portfolio memberships'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          user: v.string(),
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeCustomFieldSetting',
    describeRoute({
      description: 'Removes a custom field setting from a portfolio.',
      operationId: 'removeCustomFieldSettingForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
            },
          },
          description: 'Successfully removed the custom field from the portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove a custom field from a portfolio',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: RemoveCustomFieldSettingRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeItem',
    describeRoute({
      description: 'Remove an item from a portfolio.\nReturns an empty data block.',
      operationId: 'removeItemForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
            },
          },
          description: 'Successfully removed the item from the portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove a portfolio item',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: PortfolioRemoveItemRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolios/:portfolio_gid/removeMembers',
    describeRoute({
      description:
        'Removes the specified list of users from members of the portfolio.\nReturns the updated portfolio record.',
      operationId: 'removeMembersForPortfolio',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PortfolioResponseSchema }))),
            },
          },
          description: 'Successfully removed the members from the portfolio.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove users from a portfolio',
      tags: ['Portfolios'],
    }),
    validator('param', v.object({ portfolio_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: RemoveMembersRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
