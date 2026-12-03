import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CustomPolicySchema,
  CustomPolicyCreateRequestSchema,
  CustomPolicyRequestSchema,
  CustomPolicyResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const customPolicyHandler = new Hono()
  .get(
    '/custom_policy/',
    describeRoute({
      description:
        'This method retrieves the list of custom policies specified by the <b>policy_types</b> query parameter for the selected eBay marketplace.<br/> <br/> <span class="tablenote"><strong>Note:</strong> The following eBay marketplaces support Custom Policies: <ul><li>Germany (EBAY_DE)</li> <li>Canada (EBAY_CA)</li> <li>Australia (EBAY_AU)</li> <li>United States (EBAY_US)</li> <li>France (EBAY_FR)</li></ul></span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>As a part of Digital Services Act (DSA) requirements, all custom policies will become global (and no longer marketplace-specific) on April 3, 2023. A seller will be able to apply any custom policy to listings on any eBay marketplace where they sell.<br/><br/>Due to this change, the X-EBAY-C-MARKETPLACE-ID request header is no longer relevant. If this header is passed in after April 3, it will just be ignored in all four methods.</p></div><br/><br/>For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      operationId: 'getCustomPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomPolicyResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20411': {
                category: 'REQUEST',
                description: 'Invalid/Missing policyTypes {policyType}',
                domain: 'API_ACCOUNT',
              },
              '20415': {
                category: 'REQUEST',
                description: 'Invalid/Missing marketplaceId',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
      tags: ['custom_policy'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ policy_types: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_policy/',
    describeRoute({
      description:
        'This method creates a new custom policy in which a seller specifies their terms for complying with local governmental regulations. <br/><br/>Two Custom Policy types are supported: <ul><li>Product Compliance (PRODUCT_COMPLIANCE)</li> <li>Takeback (TAKE_BACK)</li></ul>Each Custom Policy targets a <b>policyType</b> and <b>eBay marketplace</b> combination. Multiple policies may be created as follows: <ul><li><b>Product Compliance</b>: a maximum of 10 policies per eBay marketplace may be created</li> <li><b>Takeback</b>: a maximum of 3 policies per eBay marketplace may be created</li></ul>A successful create policy call returns an HTTP status code of <b>201 Created</b> with the system-generated policy ID included in the <b>Location</b> response header.<br/><br/><b>Product Compliance Policy</b><br/><br/>Product Compliance policies disclose product information as required for regulatory compliance.<br/><br/><span class="tablenote"><strong>Note:</strong> A maximum of 10 Product Compliance policies per eBay marketplace may be created.</span> <br/><br/> <b>Takeback Policy</b><br/><br/>Takeback policies describe the seller\'s legal obligation to take back a previously purchased item when the buyer purchases a new one.<br/><br/><span class="tablenote"><strong>Note:</strong> A maximum of 3 Takeback policies per eBay marketplace may be created.</span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>As a part of Digital Services Act (DSA) requirements, all custom policies will become global (and no longer marketplace-specific) on April 3, 2023. A seller will be able to apply any custom policy to listings on any eBay marketplace where they sell.<br/><br/>Due to this change, the X-EBAY-C-MARKETPLACE-ID request header is no longer relevant. If this header is passed in after April 3, it will just be ignored in all four methods.</p></div>',
      operationId: 'createCustomPolicy',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the URL to the newly created custom policy. The URL includes the eBay-assigned <code>custom_policy_id</code>, which can be used to reference the policy.',
                type: 'string',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20411': {
                category: 'REQUEST',
                description: 'Invalid/Missing policyType',
                domain: 'API_ACCOUNT',
              },
              '20412': {
                category: 'REQUEST',
                description: 'Invalid/Missing label',
                domain: 'API_ACCOUNT',
              },
              '20413': {
                category: 'REQUEST',
                description: 'Invalid/Missing name',
                domain: 'API_ACCOUNT',
              },
              '20414': {
                category: 'REQUEST',
                description: 'Invalid/Missing description',
                domain: 'API_ACCOUNT',
              },
              '20415': {
                category: 'REQUEST',
                description: 'Invalid/Missing marketplaceId',
                domain: 'API_ACCOUNT',
              },
              '20417': {
                category: 'REQUEST',
                description: 'Maximum custom policy per site is reached',
                domain: 'API_ACCOUNT',
              },
              '20418': {
                category: 'REQUEST',
                description: 'This policy name is already used',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '409': { description: 'Policy Name already used/ Maximum no of policies per site reached' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['custom_policy'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CustomPolicyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_policy/:custom_policy_id',
    describeRoute({
      description:
        'This method retrieves the custom policy specified by the <b>custom_policy_id</b> path parameter for the selected eBay marketplace.<br/> <br/> <span class="tablenote"><strong>Note:</strong> The following eBay marketplaces support Custom Policies: <ul><li>Germany (EBAY_DE)</li> <li>Canada (EBAY_CA)</li> <li>Australia (EBAY_AU)</li> <li>United States (EBAY_US)</li> <li>France (EBAY_FR)</li></ul></span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>As a part of Digital Services Act (DSA) requirements, all custom policies will become global (and no longer marketplace-specific) on April 3, 2023. A seller will be able to apply any custom policy to listings on any eBay marketplace where they sell.<br/><br/>Due to this change, the X-EBAY-C-MARKETPLACE-ID request header is no longer relevant. If this header is passed in after April 3, it will just be ignored in all four methods.</p></div><br/><br/>For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP" target="_blank">HTTP request headers</a>.',
      operationId: 'getCustomPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomPolicySchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20415': {
                category: 'REQUEST',
                description: 'Invalid/Missing marketplaceId',
                domain: 'API_ACCOUNT',
              },
              '20416': {
                category: 'REQUEST',
                description: 'Invalid/Missing customPolicyId',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
      tags: ['custom_policy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ custom_policy_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_policy/:custom_policy_id',
    describeRoute({
      description:
        'This method updates an existing custom policy specified by the <b>custom_policy_id</b> path parameter for the selected marketplace. This method overwrites the policy\'s <b>Name</b>, <b>Label</b>, and <b>Description</b> fields. Therefore, the complete, current text of all three policy fields must be included in the request payload even when one or two of these fields will not actually be updated.<br/> <br/>For example, the value for the <b>Label</b> field is to be updated, but the <b>Name</b> and <b>Description</b> values will remain unchanged. The existing <b>Name</b> and <b>Description</b> values, as they are defined in the current policy, must also be passed in. <br/><br/>A successful policy update call returns an HTTP status code of <b>204 No Content</b>.<br/><br/><span class="tablenote"><strong>Note:</strong> The following eBay marketplaces support Custom Policies: <ul><li>Germany (EBAY_DE)</li> <li>Canada (EBAY_CA)</li> <li>Australia (EBAY_AU)</li> <li>United States (EBAY_US)</li> <li>France (EBAY_FR)</li></ul></span><br/><div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span>As a part of Digital Services Act (DSA) requirements, all custom policies will become global (and no longer marketplace-specific) on April 3, 2023. A seller will be able to apply any custom policy to listings on any eBay marketplace where they sell.<br/><br/>Due to this change, the X-EBAY-C-MARKETPLACE-ID request header is no longer relevant. If this header is passed in after April 3, it will just be ignored in all four methods.</p></div><br/><br/>For details on header values, see <a href="/api-docs/static/rest-request-components.html#HTTP">HTTP request headers</a>.',
      operationId: 'updateCustomPolicy',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '20412': {
                category: 'REQUEST',
                description: 'Invalid/Missing label',
                domain: 'API_ACCOUNT',
              },
              '20413': {
                category: 'REQUEST',
                description: 'Invalid/Missing name',
                domain: 'API_ACCOUNT',
              },
              '20414': {
                category: 'REQUEST',
                description: 'Invalid/Missing description',
                domain: 'API_ACCOUNT',
              },
              '20415': {
                category: 'REQUEST',
                description: 'Invalid/Missing marketplaceId',
                domain: 'API_ACCOUNT',
              },
              '20416': {
                category: 'REQUEST',
                description: 'Invalid/Missing customPolicyId',
                domain: 'API_ACCOUNT',
              },
              '20418': {
                category: 'REQUEST',
                description: 'This policy name is already used',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': { description: 'Policy Name already used/ Maximum no of policies per site reached' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '20500': {
                category: 'APPLICATION',
                description: 'System error.',
                domain: 'API_ACCOUNT',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.account'] }],
      tags: ['custom_policy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ custom_policy_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CustomPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
