import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AutomotivePartsCompatibilityPolicyResponseSchema,
  ExtendedProducerResponsibilityPolicyResponseSchema,
  HazardousMaterialDetailsResponseSchema,
  ItemConditionPolicyResponseSchema,
  ListingStructurePolicyResponseSchema,
  NegotiatedPricePolicyResponseSchema,
  ReturnPolicyResponseSchema,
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

export const marketplaceHandler = new Hono()
  .get(
    '/marketplace/:marketplace_id/get_automotive_parts_compatibility_policies',
    describeRoute({
      description:
        'This method returns the eBay policies that define how to list automotive-parts-compatibility items in the categories of a specific marketplace.  <br><br>By default, this method returns the entire category tree for the specified marketplace. You can limit the size of the result set by using the <b>filter</b> query parameter to specify only the category IDs you want to review.<br /><br /><span class="tablenote"><span style="color:#478415"><strong>Tip:</strong></span> This method can potentially return a very large response payload. eBay recommends that the response payload be compressed by passing in the <b>Accept-Encoding</b> request header and setting the value to <code>application/gzip</code>.</span>',
      operationId: 'getAutomotivePartsCompatibilityPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AutomotivePartsCompatibilityPolicyResponseSchema),
              ),
            },
          },
          description: 'Success',
          'x-response-codes': {
            errors: {
              '46002': {
                category: 'REQUEST',
                description:
                  'The filter value is invalid. Sample supported values: filter=categoryIds:{catId1|catId2|catId3}.',
                domain: 'API_METADATA',
              },
              '46003': {
                category: 'REQUEST',
                description: 'The specified categoryId was not found for the marketplace.',
                domain: 'API_METADATA',
              },
              '46004': {
                category: 'REQUEST',
                description: 'Only 50 Category IDs specified in the filter are considered.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '46001': {
                category: 'REQUEST',
                description: 'The specified marketplace ID was not found.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '46000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process.Contact eBay developer support for assistance.',
                domain: 'API_METADATA',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['marketplace'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_extended_producer_responsibility_policies',
    describeRoute({
      description:
        'This method returns the Extended Producer Responsibility policies for one, multiple, or all eBay categories in an eBay marketplace.<br /><br />The identifier of the eBay marketplace is passed in as a path parameter, and unless one or more eBay category IDs are passed in through the filter query parameter, this method will return metadata on every applicable category for the specified marketplace.<br /><br /><span class="tablenote"><span style="color:#004680"><strong>Note:</strong></span> Currently, the Extended Producer Responsibility policies are only applicable to a limited number of categories, and only in the EBAY_FR marketplace.</span><br /><br /><span class="tablenote"><span style="color:#478415"><strong>Tip:</strong></span> This method can potentially return a very large response payload. eBay recommends that the response payload be compressed by passing in the <b>Accept-Encoding</b> request header and setting the value to <code>application/gzip</code>.</span>',
      operationId: 'getExtendedProducerResponsibilityPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ExtendedProducerResponsibilityPolicyResponseSchema),
              ),
            },
          },
          description: 'Success',
          'x-response-codes': {
            errors: {
              '46002': {
                category: 'REQUEST',
                description:
                  'The filter value is invalid. Sample supported values: filter=categoryIds:{catId1|catId2|catId3}.',
                domain: 'API_METADATA',
              },
              '46003': {
                category: 'REQUEST',
                description: 'The specified categoryId was not found for the marketplace.',
                domain: 'API_METADATA',
              },
              '46004': {
                category: 'REQUEST',
                description: 'Only 50 Category IDs specified in the filter are considered.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '46001': {
                category: 'REQUEST',
                description: 'The specified marketplace ID was not found.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '46000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process.Contact eBay developer support for assistance.',
                domain: 'API_METADATA',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['marketplace'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_hazardous_materials_labels',
    describeRoute({
      description:
        "This method returns hazardous materials label information for the specified eBay marketplace. The information includes IDs, descriptions, and URLs (as applicable) for the available signal words, statements, and pictograms. The returned statements are localized for the default langauge of the marketplace. If a marketplace does not support hazardous materials label information, an error is returned.<p>This information is used by the seller to add hazardous materials label related information to their listings (see <a href='/api-docs/sell/static/metadata/feature-regulatorhazmatcontainer.html'>Specifying hazardous material related information</a>).</p>",
      operationId: 'getHazardousMaterialsLabels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HazardousMaterialDetailsResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '46001': {
                category: 'REQUEST',
                description: 'The specified marketplace ID was not found.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '46000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process.Contact eBay developer support for assistance.',
                domain: 'API_METADATA',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['marketplace'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_item_condition_policies',
    describeRoute({
      description:
        'This method returns item condition metadata on one, multiple, or all eBay categories on an eBay marketplace. This metadata consists of the different item conditions (with IDs) that an eBay category supports, and a boolean to indicate if an eBay category requires an item condition. <br><br>The identifier of the eBay marketplace is passed in as a path parameter, and unless one or more eBay category IDs are passed in through the <b>filter</b> query parameter, this method will return metadata on every single category for the specified marketplace. If you only want to view item condition metadata for one eBay category or a select group of eBay categories, you can pass in up to 50 eBay category ID through the <b>filter</b> query parameter.<br /><br /><span class="tablenote"><span style="color:#FF0000"><strong>Important:</strong></span> <b>Certified - Refurbished</b>-eligible sellers, and sellers who are eligible to list with the new values (EXCELLENT_REFURBISHED, VERY_GOOD_REFURBISHED, and GOOD_REFURBISHED) must use an OAuth token created with the <a href="/api-docs/static/oauth-authorization-code-grant.html" target="_blank">authorization code grant flow</a> and <b>https://api.ebay.com/oauth/api_scope/sell.inventory</b> scope in order to retrieve the refurbished conditions for the relevant categories.<br/><br/>See the <a href="/api-docs/sell/static/metadata/condition-id-values.html#Category " target="_blank">eBay Refurbished Program - Category and marketplace support</a> topic for the categories and marketplaces that support these refurbished conditions<br/><br/>These restricted item conditions will not be returned if an OAuth token created with the <a href="/api-docs/static/oauth-client-credentials-grant.html" target="_blank">client credentials grant flow</a> and <b>https://api.ebay.com/oauth/api_scope</b> scope is used, or if any seller is not eligible to list with that item condition. <br/><br/> See the <a href="/api-docs/static/oauth-scopes.html" target="_blank">Specifying OAuth scopes</a> topic for more information about specifying scopes.</span><br /><br /><span class="tablenote"><span style="color:#478415"><strong>Tip:</strong></span> This method can potentially return a very large response payload. eBay recommends that the response payload be compressed by passing in the <b>Accept-Encoding</b> request header and setting the value to <code>application/gzip</code>.</span>',
      operationId: 'getItemConditionPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemConditionPolicyResponseSchema)),
            },
          },
          description: 'Success',
          'x-response-codes': {
            errors: {
              '46002': {
                category: 'REQUEST',
                description:
                  'The filter value is invalid. Sample supported values: filter=categoryIds:{catId1|catId2|catId3}.',
                domain: 'API_METADATA',
              },
              '46003': {
                category: 'REQUEST',
                description: 'The specified categoryId was not found for the marketplace.',
                domain: 'API_METADATA',
              },
              '46004': {
                category: 'REQUEST',
                description: 'Only 50 Category IDs specified in the filter are considered.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '46001': {
                category: 'REQUEST',
                description: 'The specified marketplace ID was not found.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '46000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process.Contact eBay developer support for assistance.',
                domain: 'API_METADATA',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope',
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
          ],
        },
      ],
      tags: ['marketplace'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_listing_structure_policies',
    describeRoute({
      description:
        'This method returns the eBay policies that define the allowed listing structures for the categories of a specific marketplace. The listing-structure policies currently pertain to whether or not you can list items with variations.  <br><br>By default, this method returns the entire category tree for the specified marketplace. You can limit the size of the result set by using the <b>filter</b> query parameter to specify only the category IDs you want to review.<br /><br /><span class="tablenote"><span style="color:#478415"><strong>Tip:</strong></span> This method can potentially return a very large response payload. eBay recommends that the response payload be compressed by passing in the <b>Accept-Encoding</b> request header and setting the value to <code>application/gzip</code>.</span>',
      operationId: 'getListingStructurePolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListingStructurePolicyResponseSchema)),
            },
          },
          description: 'Success',
          'x-response-codes': {
            errors: {
              '46002': {
                category: 'REQUEST',
                description:
                  'The filter value is invalid. Sample supported values: filter=categoryIds:{catId1|catId2|catId3}.',
                domain: 'API_METADATA',
              },
              '46003': {
                category: 'REQUEST',
                description: 'The specified categoryId was not found for the marketplace.',
                domain: 'API_METADATA',
              },
              '46004': {
                category: 'REQUEST',
                description: 'Only 50 Category IDs specified in the filter are considered.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '46001': {
                category: 'REQUEST',
                description: 'The specified marketplace ID was not found.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '46000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process.Contact eBay developer support for assistance.',
                domain: 'API_METADATA',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['marketplace'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_negotiated_price_policies',
    describeRoute({
      description:
        'This method returns the eBay policies that define the supported negotiated price features (like "best offer") for the categories of a specific marketplace.  <br><br>By default, this method returns the entire category tree for the specified marketplace. You can limit the size of the result set by using the <b>filter</b> query parameter to specify only the category IDs you want to review.<br /><br /><span class="tablenote"><span style="color:#478415"><strong>Tip:</strong></span> This method can potentially return a very large response payload. eBay recommends that the response payload be compressed by passing in the <b>Accept-Encoding</b> request header and setting the value to <code>application/gzip</code>.</span>',
      operationId: 'getNegotiatedPricePolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NegotiatedPricePolicyResponseSchema)),
            },
          },
          description: 'Success',
          'x-response-codes': {
            errors: {
              '46002': {
                category: 'REQUEST',
                description:
                  'The filter value is invalid. Sample supported values: filter=categoryIds:{catId1|catId2|catId3}.',
                domain: 'API_METADATA',
              },
              '46003': {
                category: 'REQUEST',
                description: 'The specified categoryId was not found for the marketplace.',
                domain: 'API_METADATA',
              },
              '46004': {
                category: 'REQUEST',
                description: 'Only 50 Category IDs specified in the filter are considered.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '46001': {
                category: 'REQUEST',
                description: 'The specified marketplace ID was not found.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '46000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process.Contact eBay developer support for assistance.',
                domain: 'API_METADATA',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['marketplace'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/marketplace/:marketplace_id/get_return_policies',
    describeRoute({
      description:
        'This method returns the eBay policies that define whether or not you must include a return policy for the items you list in the categories of a specific marketplace, plus the guidelines for creating domestic and international return policies in the different eBay categories.  <br><br>By default, this method returns the entire category tree for the specified marketplace. You can limit the size of the result set by using the <b>filter</b> query parameter to specify only the category IDs you want to review.<br /><br /><span class="tablenote"><span style="color:#478415"><strong>Tip:</strong></span> This method can potentially return a very large response payload. eBay recommends that the response payload be compressed by passing in the <b>Accept-Encoding</b> request header and setting the value to <code>application/gzip</code>.</span>',
      operationId: 'getReturnPolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReturnPolicyResponseSchema)),
            },
          },
          description: 'Success',
          'x-response-codes': {
            errors: {
              '46002': {
                category: 'REQUEST',
                description:
                  'The filter value is invalid. Sample supported values: filter=categoryIds:{catId1|catId2|catId3}.',
                domain: 'API_METADATA',
              },
              '46003': {
                category: 'REQUEST',
                description: 'The specified categoryId was not found for the marketplace.',
                domain: 'API_METADATA',
              },
              '46004': {
                category: 'REQUEST',
                description: 'Only 50 Category IDs specified in the filter are considered.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '46001': {
                category: 'REQUEST',
                description: 'The specified marketplace ID was not found.',
                domain: 'API_METADATA',
              },
            },
          },
        },
        '404': { description: 'Not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '46000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process.Contact eBay developer support for assistance.',
                domain: 'API_METADATA',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['marketplace'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
