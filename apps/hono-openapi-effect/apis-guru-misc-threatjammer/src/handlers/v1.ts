import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AclListCollectionOutputSchema,
  ActivityCollectionOutputSchema,
  AutonomousSystemOutputSchema,
  AutonomousSystemPrefixOutputSchema,
  AutonomousSystemPrefixesOutputSchema,
  AutonomousSystemRegistryOutputSchema,
  AutonomousSystemStatusOutputSchema,
  BodyAssessIpSetCsvV1AssessIpCsvPostSchema,
  BodyAssessIpSetCsvV1GeoCsvPostSchema,
  BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema,
  BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema,
  BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
  BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
  BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
  BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
  BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema,
  BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema,
  BodyDeleteTokenV1OriginTokenDeleteSchema,
  BodyDisableOriginTokenV1OriginTokenDisablePutSchema,
  BodyEnableOriginTokenV1OriginTokenEnablePutSchema,
  BodyParseUserAgentsCsvV1UaCsvPostSchema,
  BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema,
  BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema,
  BodyQueryOriginStatusV1OriginStatusPostSchema,
  BodyQueryOriginTokenInfoV1OriginTokenPostSchema,
  BodyUpdateConfigurationOriginV1OriginPutSchema,
  BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema,
  BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
  BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
  BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema,
  DatacenterOutputSchema,
  DatacenterPrefixOutputSchema,
  DatacenterPrefixesOutputSchema,
  DatasetTypeCollectionOutputSchema,
  DatasetTypeOutputSchema,
  DeviceOutputSchema,
  FamilyOutputSchema,
  GeoIPCollectionOutputSchema,
  GeoIPOutputSchema,
  HTTPValidationErrorSchema,
  IPAssessmentCollectionOutputSchema,
  IPAssessmentOutputSchema,
  IPListCollectionOutputSchema,
  IPListOutputSchema,
  IPLogCollectionOutputSchema,
  IPLogOutputSchema,
  OSOutputSchema,
  OriginAddressStatusCollectionOutputSchema,
  OriginClientAnalysisCollectionOutputSchema,
  OriginCollectionOutputSchema,
  OriginCookieIdStatusCollectionOutputSchema,
  OriginOutputSchema,
  OriginScriptsOutputSchema,
  OriginStatusDetailsCollectionOutputSchema,
  OriginStatusDetailsOutputSchema,
  OriginStatusOutputSchema,
  OriginTokenCollectionOutputSchema,
  OriginTokenInputSchema,
  OriginTokenOutputSchema,
  OriginTrafficAnalysisCollectionOutputSchema,
  PrivateAclGroupListCollectionOutputSchema,
  PrivateAclGroupListOutputSchema,
  PrivateAclListCollectionOutputSchema,
  PublicAclGroupListCollectionOutputSchema,
  PublicAclGroupListOutputSchema,
  SourceCollectionOutputSchema,
  SourceTimeRangeOutputSchema,
  TokenOutputSchema,
  TypeOutputSchema,
  UACollectionOutputSchema,
  UAOutputSchema,
  VendorOutputSchema,
  V1ModelsSourceSourceOutputSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/allowlist/private',
    describeRoute({
      description:
        '### What\nCreates a new allowlist with the information given and binded to the current user. The parameters are:\n - name\n - description\n - tags\n - expiry\n - Time to Live (TTL)\n - Resource Type (`CIDR`, `AS`, `COUNTRY`, `CONTINENT`, `DATACENTER_ID` and `USER AGENT`)\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request will immediately return a 202 Accepted response. The operation will also return the UUID of the list.\n\n### Parameters\nIn the query string the ID of the private allow list to delete.\n\nIn the body the following parameters:\n- ``name``: A human readable name of the list.\n- ``description``: A long detailed information about what the list contains and how it is used.\n- ``tags``: A list of tags that describe the list.\n- ``ttl``: (Optional) The Time To Live of the list, in seconds. If it does not exist, it will never expire.\n- ``resource_type``: The type of resource that the list contains. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT``,    ``DATACENTER_ID`` or ``USER AGENT``.\n\n### Result\nIt should always return a 202 Accepted response with the UUID of the new list in the body.\n\n### Errors\n\n- If the information is not valid, it will return a `422` (Unprocessable Entity) error.\n- If the ttl is negative, it will return a `400` (Bad Request) error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'create_private_allowlist_of_the_user_v1_allowlist_private_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID()))),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Creates a new private allowlist binded to the user.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(BodyCreatePrivateAllowlistOfTheUserV1AllowlistPrivatePostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/all',
    describeRoute({
      description:
        '### What\nObtain the set of private allow lists of the user available in the service.\n\n### Parameters\nNo parameters\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as a allowlist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED`` it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_all_private_allowlists_v1_allowlist_private_all_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of private allowlists of the user.',
      tags: ['Allowlist data query and management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/all/:resource_type',
    describeRoute({
      description:
        '### What\nObtain the set of private allow lists of the user available in the service filtering by resource type. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``\n\n### Parameters\nThe ``resource type`` to filter. The values can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as a allowlist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED`` it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\n- If the resource type is not valid, it will return a ``400`` error.\n\nIt will also return the API Global errors described in the API description.',
      operationId:
        'get_all_private_allowlists_by_resource_type_v1_allowlist_private_all__resource_type__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of private allowlists of the user by resource type.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/ip/:address',
    describeRoute({
      description:
        '### What\nObtain the list of all the different private allowlists where the IP address entered by the user. The allowlisted forbidden datasets are the ones submitted manually by the user from files or indidual items.\n\n### Parameters\nThe endpoint accepts the `address` parameter as query string.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual status.\n- ``cidrs``: the URI of the lists of CIDRs where the IP was found.\n- ``country``: the URIs where the lists of countries where the IP address was found\n- ``continent``: the URI where the continent where the IP address was found.\n- ``asn``: the URIs where the list of continents of the ASN where the IP address was found.\n- ``datacenter``: the URIs of the lists of datacenters where the IP address was found. If not found, the result is an empty string.\n- ``reported``: the URI of the information of the IP address reported by the user. For allowlist should be empty.\n\n### Errors\n- a `422 Unprocessable Entity` error if the IP address was malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_resource_denylists_v1_allowlist_private_ip__address__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AclListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the different private allowlists where the IP address was found.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id',
    describeRoute({
      description:
        '### What\nObtain the details of the private allow list of the user available in the service.\n\n### Parameters\nPass the private allowlist ID as query parameter.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to individual information of the list.\n- ``name``: A human readable name of the list.\n- ``description``: A long detailed information about what the list contains and how it is used.\n- ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n- ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n- ``created_at``: Unix timestamp in seconds when the list was created.\n- ``updated_at``: Unix timestamp in seconds when the list was updated.\n- ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n- ``origins``: list of websites that are using the list as a allowlist.\n    - ``self``: the URI to all the list of origins.\n    - ``lists``: list of lists that the origin is using.\n        - ``self``: the URI to the individual information of the list.\n        - ``origin``: the protocol and domain of the website that is using the list.\n        - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED`` it means that the list is not available anymore if not renewed.\n        - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n        - ``created_at``: Unix timestamp in seconds when the list was created.\n        - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\n- If the allow list is not a valid UUID, it will return a 422 error.\n- If the private allowlist ID does not exist, it will return a ``404`` error.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'get_single_allowlist_v1_allowlist_private__allowlist_id__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateAclGroupListOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the details of a specific private allowlist of the user.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id',
    describeRoute({
      description:
        '### What\nUpdates the information that describes the allowlist of the user in the system. The parameters that can be modified are:\n - name\n - description\n - tags\n - expiry\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request will immediately return a 202 Accepted response.\n\n### Parameters\nIn the query string the ID of the private allow list to delete.\n\nIn the body the following parameters:\n- ``name``: (Optional) A human readable name of the list.\n- ``description``: (Optional) A long detailed information about what the list contains and how it is used.\n- ``tags``: (Optional) A list of tags that describe the list.\n- ``expiry``: (Optional) Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\n- If the list does not exist, it will return a `404` (Not found) error.\n- If the list is a default list, it will return a `403` (Forbidden) error.\n- If the allow list is not a valid UUID, it will return a `422` (Unprocessable Entity) error.\n- If the expiry is not a valid timestamp, it will return a `422` (Unprocessable Entity) error.\n- If the expiry is in the past, it will return a `400` (Bad Request) error.\n- If the name is not a string, it will return a `422` (Unprocessable Entity) error.\n- If the description is not a string, it will return a `422` (Unprocessable Entity) error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'update_private_allowlist_of_the_user_v1_allowlist_private__allowlist_id__put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update the information of an existing private allowlist of the user.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyUpdatePrivateAllowlistOfTheUserV1AllowlistPrivateAllowlistIdPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id',
    describeRoute({
      description:
        '### What\nDelete all the bindings between a user and a private allowlist. This will remove the content of the allowlist, the allowlist from the user and also all the origins that are using the allowlist.\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request willimmediately return a 202 Accepted response.\n\n### Parameters\nIn the query string the ID of the private allow list to delete.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\n- If the list does not exist, it will return a 404 error.\n- If the allow list is not a valid UUID, it will return a 422 error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'delete_the_allowlist_v1_allowlist_private__allowlist_id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete all the bindings between a user and a private allowlist.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/private/:allowlist_id/content',
    describeRoute({
      description:
        '### What\nReturns the content of the private allowlist of the user. The content can be CIDRs, ASNs, countries, continents or    datacenter IDs.\n\n### Parameters\nPass the private allowlist ID as query parameter.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to the content of the list.\n- ``cidrs``: (Optional) list of CIDRs in the list.\n- ``asns``: (Optional) list of ASNs in the list.\n- ``countries``: (Optional) list of countries in the list.\n- ``continents``: (Optional) list of continents in the list.\n- ``datacenters``: (Optional) list of datacenters in the list.\n\n### Errors\n\n- If the allow list is not a valid UUID, it will return a ``422`` (Unprocessable Entity) error.\n- If the private allowlist ID does not exist, it will return a ``404`` (Not found) error.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'get_allowlist_content_v1_allowlist_private__allowlist_id__content_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateAclListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the content of a private allowlist of the user.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/content',
    describeRoute({
      description:
        "### What\nAdd or remove content of a private allowlist of the user. The content can be CIDRs, ASNs, countries, continents or datacenter IDs.\n\nThe number of elements allowed in all the lists are limited depending on the plan of the user:\n- Free: 100 elements\n- Basic: 1000 elements\n- Premium: 10000 elements\n\n### Parameters\nPass the private allowlist ID as query parameter.\n\nIn the body the following parameters:\n- ``append``: (Optional) Add CIDRs, ASNs, countries, continents or datacenter IDs to add to the list. It's not possible to mix different resource types in the same list.\n- ``remove``: (Optional) Extract CIDRs, ASNs, countries, continents or datacenter IDs to add to the list. It's not possible to mix different resource types in the same list.\n\n\n### Result\nIf successful, it will return a ``202`` (Accepted) response with an empty body. The operation is asynchronous,and can take several seconds to complete.\n\n### Errors\n\n- If the allow list is not a valid UUID, it will return a ``422`` (Unprocessable Entity) error.\n- If the private allowlist ID does not exist, it will return a ``404`` (Not found) error.\n- If the ``append`` or ``remove`` parameters are not processable, it will return a ``422`` (Unprocessable Entity) error.\n- If the number of elements in the lists is over the limit, it will return a ``413`` (Payload Too Large) error.\n\nIt will also return the API Global errors described in the API description.",
      operationId:
        'update_private_content_of_the_allowlist_of_the_user_v1_allowlist_private__allowlist_id__content_put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Add or remove content of a private allowlist of the user.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyUpdatePrivateContentOfTheAllowlistOfTheUserV1AllowlistPrivateAllowlistIdContentPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/private/:allowlist_id/content',
    describeRoute({
      description:
        '### What\nDelete all the content of a private allowlist of the user. This will remove all the elements, and there is no way to recover them.\n\n### Parameters\nPass the private allowlist ID as query parameter.\n\n### Result\nIf successful, it will return a ``202`` (Accepted) response with an empty body. The operation is asynchronous,and can take several seconds to complete.\n\n### Errors\n\n- If the allow list is not a valid UUID, it will return a ``422`` (Unprocessable Entity) error.\n- If the private allowlist ID does not exist, it will return a ``404`` (Not found) error.\n\nIt will also return the API Global errors described in the API description.',
      operationId:
        'delete_the_allowlist_content_v1_allowlist_private__allowlist_id__content_delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete all the content of a private allowlist of the user.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/private/:allowlist_id/origin',
    describeRoute({
      description:
        '### What\nChange the status of the origin of an allow list to ``ACTIVE``, ``INACTIVE`` or ``DELETED``.\n\nAn ``ACTIVE`` origin will apply the allow list to the protocol and domain of the origin. An origin can be created and activated simply toogling the ``ACTIVE`` status. As an optional parameter it can be provided an ``ttl`` or Time To Live parameter of the origin in the list in seconds. After the TTL expires, the origin will be removed from the list.  If the TTL is not provided, the origin will never expire.\n\nAn ``INACTIVE`` origin will not apply the allow list to the protocol and domain of the origin.\n\nA ``DELETED`` origin will be removed from the list. It will not be used by the service anymore. The user can activate it again with the ``ACTIVE`` status.\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request will  immediately return a 202 Accepted response.\n\n*This operation is not available in the Freemium plan.*\n\n### Parameters\nIn the query string the ID of the allow list to change the status.\nIn the body the JSON object with the following fields:\n- ``origin``: The protocol and domain of the origin. It can be ``http://example.com`` or ``https://example.com``.\n- ``status``: The status of the list. It can be ``ACTIVE``, ``INACTIVE`` or ``DELETED``.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\nIf the status is not ``ACTIVE`` or ``INACTIVE``, it will return a 422 error.\nIf the TTL is negative in the past, it will return a 422 error.\nIf the allow list is not a valid UUID, it will return a 422 error.\nIf the origin is not a valid URL, it will return a 400 error.\nIf the allowlist is not active, it will returna 409 error.\nIf the origin is not found in the set owned by the user, it will return a 404 error.\n\nIt will return the API Global errors described in the API description.',
      operationId:
        'change_status_of_the_origin_allowlist_v1_allowlist_private__allowlist_id__origin_put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Toogle the status of the origin in an allow list.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheOriginAllowlistV1AllowlistPrivateAllowlistIdOriginPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/all',
    describeRoute({
      description:
        '### What\nObtain the set of public allow lists available in the service and also which ones are already selected by the user and wich ones are not.\n\n### Parameters\nNo parameters\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``    it means that the list is not available anymore if not renewed.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\nIf the list is already selected by the user, the JSON object will also contain the following fields:\n- ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n- ``origins``: list of websites that are using the list as an allowlist.\n    - ``self``: the URI to all the list of origins.\n    - ``lists``: list of lists that the origin is using.\n        - ``self``: the URI to the individual information of the list.\n        - ``origin``: the protocol and domain of the website that is using the list.\n        - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``        it means that the list is not available anymore if not renewed.\n        - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n        - ``created_at``: Unix timestamp in seconds when the list was created.\n        - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_all_public_allowlists_v1_allowlist_public_all_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of public allowlists.',
      tags: ['Allowlist data query and management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/all/:resource_type',
    describeRoute({
      description:
        '### What\nObtain the set of public allow lists available in the service and also which ones are already selected by the user and wich ones are not filtering by the resource type.\n\n### Parameters\nThe ``resource type`` to filter. The values can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``    it means that the list is not available anymore if not renewed.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\nIf the list is already selected by the user, the JSON object will also contain the following fields:\n- ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n- ``origins``: list of websites that are using the list as an allowlist.\n    - ``self``: the URI to all the list of origins.\n    - ``lists``: list of lists that the origin is using.\n        - ``self``: the URI to the individual information of the list.\n        - ``origin``: the protocol and domain of the website that is using the list.\n        - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``        it means that the list is not available anymore if not renewed.\n        - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n        - ``created_at``: Unix timestamp in seconds when the list was created.\n        - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId:
        'get_all_public_allowlists_by_resource_type_v1_allowlist_public_all__resource_type__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of public allowlists by resource type.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/ip/:address',
    describeRoute({
      description:
        '### What\nObtain the list of all the different public allowlists where the IP address entered by the user is. The public allowlists are the ones activated by the user, but managed by Threatjammer administrators.\n\n### Parameters\nThe endpoint accepts the `address` parameter as query string.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual status.\n- ``cidrs``: the URI of the lists of CIDRs where the IP was found.\n- ``country``: the URIs where the lists of countries where the IP address was found\n- ``continent``: the URI where the continent where the IP address was found.\n- ``asn``: the URIs where the list of continents of the ASN where the IP address was found.\n- ``datacenter``: the URIs of the lists of datacenters where the IP address was found. If not found, the result is an empty string.\n\n### Errors\n- a `422 Unprocessable Entity` error if the IP address was malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_resource_allowlists_v1_allowlist_public_ip__address__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AclListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the different public allowlists where the IP address was found.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/owned',
    describeRoute({
      description:
        '### What\nObtain the set of public allow lists available in the service selected by the user.\n\n### Parameters\nNo parameters\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``    it means that the list is not available anymore if not renewed.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as an allowlist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``            it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_public_allowlists_owned_by_the_user_v1_allowlist_public_owned_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of owned allowlists.',
      tags: ['Allowlist data query and management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/owned/:resource_type',
    describeRoute({
      description:
        '### What\nObtain the set of public allow lists selected by the user and wich ones are not filtering by the resource type.\n\n### Parameters\nThe ``resource type`` to filter. The values can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``    it means that the list is not available anymore if not renewed.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as an allowlist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``            it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId:
        'get_all_owned_allowlists_by_resource_type_v1_allowlist_public_owned__resource_type__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of public allowlists of a user by resource type.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/allowlist/public/:allowlist_id',
    describeRoute({
      description:
        '### What\nObtain the details of an allow list available in the service.\n\n### Parameters\nNo parameters\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual information of the list.\n- ``name``: A human readable name of the list.\n- ``description``: A long detailed information about what the list contains and how it is used.\n- ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n- ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n- ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``it means that the list is not available anymore if not renewed.\n- ``created_at``: Unix timestamp in seconds when the list was created.\n- ``updated_at``: Unix timestamp in seconds when the list was updated.\n\nIf the list is already selected by the user, the JSON object will also contain the following fields:\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as an allowlist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``            it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_single_allowlist_v1_allowlist_public__allowlist_id__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the details of the allowlist.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id',
    describeRoute({
      description:
        '### What\nChange the status of an allow list to ``ACTIVE`` or ``INACTIVE``. An ``INACTIVE`` list will not be used by the service. An ``ACTIVE`` list will be used by the service. As an optional parameter it can be provided an ``expiry`` date in seconds since epoch. If not provided, the list will never expire.\n\n This is an asynchronous operation. It can take several seconds until the operation completes, but the request will  immediately return a 202 Accepted response.\n\n### Parameters\nIn the query string the ID of the allow list to change the status.\nIn the body the JSON object with the following fields:\n- ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE``.\n- ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\nIf the status is not ``ACTIVE`` or ``INACTIVE``, it will return a 422 error.\nIf the expiry is not a valid timestamp, it will return a 422 error.\nIf the allow list is not a valid UUID, it will return a 422 error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'change_status_of_the_allowlist_v1_allowlist_public__allowlist_id__put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Toogle the status of an allow list.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheAllowlistV1AllowlistPublicAllowlistIdPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/allowlist/public/:allowlist_id',
    describeRoute({
      description:
        '### What\nDelete all the bindings between a user and an allowlist. This will remove the allowlist from the user and also all the origins that are using the allowlist.\n\n This is an asynchronous operation. It can take several seconds until the operation completes, but the request will  immediately return a 202 Accepted response.\n\n### Parameters\nIn the query string the ID of the allow list to change the status.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\nIf the allow list is not a valid UUID, it will return a 422 error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'delete_the_allowlist_v1_allowlist_public__allowlist_id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete all the bindings between a user and an allowlist.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/allowlist/public/:allowlist_id/origin',
    describeRoute({
      description:
        '### What\nChange the status of the origin of an allow list to ``ACTIVE``, ``INACTIVE`` or ``DELETED``.\n\nAn ``ACTIVE`` origin will apply the allow list to the protocol and domain of the origin. An origin can be created and activated simply toogling the ``ACTIVE`` status. As an optional parameter it can be provided an ``ttl`` or Time To Live parameter of the origin in the list in seconds. After the TTL expires, the origin will be removed from the list.  If the TTL is not provided, the origin will never expire.\n\nAn ``INACTIVE`` origin will not apply the allow list to the protocol and domain of the origin.\n\nA ``DELETED`` origin will be removed from the list. It will not be used by the service anymore. The user can activate it again with the ``ACTIVE`` status.\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request will  immediately return a 202 Accepted response.\n\n*This operation is not available in the Freemium plan.*\n\n### Parameters\nIn the query string the ID of the allow list to change the status.\nIn the body the JSON object with the following fields:\n- ``origin``: The protocol and domain of the origin. It can be ``http://example.com`` or ``https://example.com``.\n- ``status``: The status of the list. It can be ``ACTIVE``, ``INACTIVE`` or ``DELETED``.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\nIf the status is not ``ACTIVE`` or ``INACTIVE``, it will return a 422 error.\nIf the TTL is negative in the past, it will return a 422 error.\nIf the allow list is not a valid UUID, it will return a 422 error.\nIf the origin is not a valid URL, it will return a 400 error.\nIf the allowlist is not active, it will returna 409 error.\nIf the origin is not found in the set owned by the user, it will return a 404 error.\n\nIt will return the API Global errors described in the API description.',
      operationId:
        'change_status_of_the_origin_allowlist_v1_allowlist_public__allowlist_id__origin_put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Toogle the status of the origin in an allow list.',
      tags: ['Allowlist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allowlist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheOriginAllowlistV1AllowlistPublicAllowlistIdOriginPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/ip/:ip_address',
    describeRoute({
      description:
        "### What\nObtain the IPv4 or IPv6 prefix and the Autonomous System information of the IP address passed as a parameter.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``ip_address``: (Mandatory) The IPv4 or IPv6 address to be queried.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to individual IPv4 prefix.\n- ``asn``: the URI to query the full details of the ASN.\n- ``object_type``: the type of the prefix. The allowed values are: IPv4 or IPv6.\n- ``maintainer``: the information about the maintainer of this prefix in the registry.\n- ``description``: the description of the prefix as registered in the registry.\n- ``registry_date``: the date of registration of the prefix in the registry. The format is YYYY-MM-DD.\n- ``registry_status``: the URI of the status of the prefix as stored in the registry.\n- ``score``: The risk score of the prefix. It ranges from 0 to 99.\n- ``risk``: The risk of the prefix. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if the prefix information was not found.\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_IP_address_network_information_v1_asn_ip__ip_address__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutonomousSystemPrefixOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the IPv4 or IPv6 prefix of the IP address given.',
      tags: ['Autonomous Systems information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/asn/prefix',
    describeRoute({
      description:
        "### What\nObtain the IPv4 or IPv6 prefix and the Autonomous System information of the CIDR passed in the body as a POST method. This endpoint works around the problem of passing '/' addresses in the URI.\n\n### Parameters\nThe endpoint accepts only the following parameter in the body as a JSON object:\n- ``prefix``: (Mandatory) The CIDR v4 or v6 to be queried.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to individual IPv4 prefix.\n- ``asn``: the URI to query the full details of the ASN.\n- ``object_type``: the type of the prefix. The allowed values are: IPv4 or IPv6.\n- ``maintainer``: the information about the maintainer of this prefix in the registry.\n- ``description``: the description of the prefix as registered in the registry.\n- ``registry_date``: the date of registration of the prefix in the registry. The format is YYYY-MM-DD.\n- ``registry_status``: the URI of the status of the prefix as stored in the registry.\n- ``score``: The risk score of the prefix. It ranges from 0 to 99.\n- ``risk``: The risk of the prefix. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if the prefix information was not found.\n- a `422 Unprocessable Entity` error if the CIDR is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_asn_prefix_information_v1_asn_prefix_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutonomousSystemPrefixOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the IPv4 or IPv6 prefix of the CIDR given.',
      tags: ['Autonomous Systems information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(BodyQueryAsnPrefixInformationV1AsnPrefixPostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/registry/all',
    describeRoute({
      description:
        '### What\nObtain the list of Regional Internet Registries (RIRs) entities worldwide.\n\n### Parameters\nNo parameters are required.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual RIR.\n- ``name``: the RIR name.\n- ``code``: the internal code of the RIR in the system. Possible values are: iana, arin, ripencc, afrinic, apnic, lacnic.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId: 'query_registry_names_v1_asn_registry_all_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AutonomousSystemRegistryOutputSchema)),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the list of the Regional Internet Registries (RIRs) entities worldwide.',
      tags: ['Autonomous Systems information'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/registry/:code',
    describeRoute({
      description:
        '### What\nObtain the information about the Regional Internet Registries (RIRs) given as a parameter.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``code``: (Mandatory) The code that identifies uniquely the RIR. Possible values are: iana, arin, ripencc, afrinic, apnic, lacnic.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to individual RIR.\n- ``name``: the RIR name.\n- ``code``: the internal code of the RIR in the system.\n\n### Errors\n- a `422 Unprocessable Entity` error if the code is not one of the available.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_registry_by_the_name_v1_asn_registry__code__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutonomousSystemRegistryOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of a Regional Internet Registries (RIRs) given.',
      tags: ['Autonomous Systems information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals(['iana', 'arin', 'ripencc', 'afrinic', 'apnic', 'lacnic']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/status/all',
    describeRoute({
      description:
        '### What\nObtain the list of status of an object can be in a registry.\n\n### Parameters\nNo parameters are required.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual status.\n- ``name``: the code name.\n- ``code``: the internal code of the status in the system. Possible values are: assigned, reserved, allocated, available.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId: 'query_status_names_v1_asn_status_all_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(AutonomousSystemStatusOutputSchema)),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the list of status of an object in a registry.',
      tags: ['Autonomous Systems information'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/status/:code',
    describeRoute({
      description:
        '### What\nObtain the information about the status of an object in the registry as a parameter.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``code``: (Mandatory) The code that identifies uniquely the status in the registry. Possible values are: assigned, reserved, allocated, available.\n\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to individual status.\n- ``name``: the human readable name of the status.\n- ``code``: the internal code of the status in the system.\n\n### Errors\n- a `422 Unprocessable Entity` error if the code is not one of the available.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_status_by_the_name_v1_asn_status__code__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutonomousSystemStatusOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of a status given.',
      tags: ['Autonomous Systems information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literals(['assigned', 'reserved', 'available', 'allocated']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number',
    describeRoute({
      description:
        "### What\nObtain the full details of the Autonomous System Number (ASN) passed as a parameter.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``number``: (Mandatory) The ASN number to be queried.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``name``: the name of the Autonomous System as registered in the registries databases.\n- ``description``: the description of the Autonomous System as registered in the registries databases.\n- ``country_code``: the ISO 3166-1 alpha-2 country code of the Autonomous System.\n- ``registry_date``: the date of registration of the Autonomous System in the registry. The format is YYYY-MM-DD.\n- ``registry``: the URI of the registry where the Autonomous System is registered.\n- ``status``: the status of the Autonomous System as stored in the registry.\n- ``prefixes``: the URI to the list of prefixes that belong to the Autonomous System.\n- ``score``: The risk score of the Autonomous System. It ranges from 0 to 99.\n- ``risk``: The risk of the Autonomous System. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if the AS was not found.\n- a `422 Unprocessable Entity` error if the AS number is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_asn_v1_asn__number__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutonomousSystemOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the Autonomous System details of the AS number given.',
      tags: ['Autonomous Systems information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/asn/:number/prefixes',
    describeRoute({
      description:
        "### What\nObtain the full list of IPv4 and IPv6 prefixes of the Autonomous System Number (ASN) passed as a parameter.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``number``: (Mandatory) The ASN number to be queried.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``asn``: the URI to query the full details of the ASN.\n- ``prefixes_v4``: the list of IPv4 prefixes that belong to the ASN. Each element of the list is a JSON object with the following structure:\n    - ``self``: the URI to individual IPv4 prefix.\n    - ``asn``: the URI to query the full details of the ASN.\n    - ``object_type``: the type of the prefix. The allowed values are: IPv4.\n    - ``maintainer``: the information about the maintainer of this prefix in the registry.\n    - ``description``: the description of the prefix as registered in the registry.\n    - ``registry_date``: the date of registration of the prefix in the registry. The format is YYYY-MM-DD.\n    - ``registry_status``: the URI of the status of the prefix as stored in the registry.\n    - ``score``: The risk score of the prefix. It ranges from 0 to 99.\n    - ``risk``: The risk of the prefix. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n- ``prefixes_v6``: the list of IPv6 prefixes that belong to the ASN. Each element of the list is a JSON object with the following structure:\n    - ``self``: the URI to individual IPv6 prefix.\n    - ``asn``: the URI to query the full details of the ASN.\n    - ``object_type``: the type of the prefix. The allowed values are: IPv6.\n    - ``maintainer``: the information about the maintainer of this prefix in the registry.\n    - ``description``: the description of the prefix as registered in the registry.\n    - ``registry_date``: the date of registration of the prefix in the registry. The format is YYYY-MM-DD.\n    - ``registry_status``: the URI of the status of the prefix as stored in the registry.\n    - ``score``: The risk score of the prefix. It ranges from 0 to 99.\n    - ``risk``: The risk of the prefix. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if the AS was not found.\n- a `422 Unprocessable Entity` error if the AS number is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_asn_prefixes_list_v1_asn__number__prefixes_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutonomousSystemPrefixesOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the list of IPv4 and IPv6 prefixes of the AS number given.',
      tags: ['Autonomous Systems information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip',
    describeRoute({
      description:
        "### What\nObtain a numerical score and a risk assessment of all the IP addresses passed as argument.\n\n### Parameters\nA list of public IPv4 or IPv6 addresses is required in the body of the request.\n\n### Result\nThe result contains a list of the result for each IP address, with two main sets of data:\n- The score is a number **between 0 and 99** describing the probability of the IP address being a malicious one, being **0** means that the IP address is not malicious and is not a threat. Being **99** means that the service behind the IP address is probably malicious an certainly a threat.\n\n- The list of information gathered from the IP address to obtain the score.\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``score``: The score of the IP address. It ranges from 0 to 99.\n- ``risk``: The risk of the IP address. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n- ``reason``: It's a human readable representation of the reason of the risk.\n- ``datasets``: The IP address was found in the these lists of datasets used to obtain the risk score. Datasets are described as a list of URIs.\n- ``sources``: The IP address was found in the these source lists at an specific time with a specific risk score. Sources are described as a list of URIs.\n- ``log``: The activity of the IP address in the different datasets used to obtain the risk score. The log is a URI reference.\n- ``asn``: The information about the Autonomous System (AS) of the IP address. The AS is described as an URI.\n- ``asn_prefix``: The information about the Autonomous System (AS) network prefix of the IP address. The prefix is described as an URI.\n- ``datacenter``: If the IP address is part of a datacenter pool, the information about the datacenter is described as an URI.\n- ``datacenter_prefix``: The information about the Datacenter network prefix of the IP address. The `asn_prefix` and `datacenter_prefix` can be the same, but it is not mandatory. The prefix is described as an URI.\n- ``denylisted``: If the IP address was denylisted by the user, the information about the denylisted IP address is described as an URI.\n- ``first_appearence``: URI to the first appearance of the IP address in the different datasets used to obtain the risk score.\n- ``last_appearence``: URI to the last appearance of the IP address in the different datasets used to obtain the risk score.\n\n### Errors\nThe endpoint will return the following errors:\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nThe private IP addresses will be ignored, if any.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'assess_ip_set_v1_assess_ip_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAssessmentCollectionOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the risk score of all IP address passed in the body and other data signals.',
      tags: ['Data assessment'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(500),
          Schema.isUnique(),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assess/ip/csv',
    describeRoute({
      description:
        "### What\nObtain a numerical score and a risk assessment of all the IP addresses uploaded with a text file.\n\n### Parameters\n- A text file with a list of public IPv4 or IPv6 addresses.\n- A header `Content-Type: multipart/form-data` is required.\n- (optional) in the query string the parameeter `strict_parse`: If set to `true`, no malformed IP addresses allowed, returning an error. If set to `false`, malformed IP addresses will be ignored.\n\nExample:\n```\ncurl -X 'POST' \\\n  'https://dublin.api.threatjammer.com/v1/asses/ip/csv[?strict_parse=true|false]' \\\n  -H 'accept: application/json' \\\n  -H 'Authorization: Bearer YOUR_API_KEY' \\\n  -H 'Content-Type: multipart/form-data' \\\n  -F 'csv_file=@YOUR_TEXT_FILE;type=text/csv'\n```\n\n### Result\nThe result contains a list of the result for each IP address, with two main sets of data:\n- The score is a number **between 0 and 99** describing the probability of the IP address being a malicious one, being **0** means that the IP address is not malicious and is not a threat. Being **99** means that the service behind the IP address is probably malicious an certainly a threat.\n\n- The list of information gathered from the IP address to obtain the score.\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``score``: The score of the IP address. It ranges from 0 to 99.\n- ``risk``: The risk of the IP address. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n- ``reason``: It's a human readable representation of the reason of the risk.\n- ``datasets``: The IP address was found in the these lists of datasets used to obtain the risk score. Datasets are described as a list of URIs.\n- ``sources``: The IP address was found in the these source lists at an specific time with a specific risk score. Sources are described as a list of URIs.\n- ``log``: The activity of the IP address in the different datasets used to obtain the risk score. The log is a URI reference.\n- ``asn``: The information about the Autonomous System (AS) of the IP address. The AS is described as an URI.\n- ``asn_prefix``: The information about the Autonomous System (AS) network prefix of the IP address. The prefix is described as an URI.\n- ``datacenter``: If the IP address is part of a datacenter pool, the information about the datacenter is described as an URI.\n- ``datacenter_prefix``: The information about the Datacenter network prefix of the IP address. The `asn_prefix` and `datacenter_prefix` can be the same, but it is not mandatory. The prefix is described as an URI.\n- ``denylisted``: If the IP address was denylisted by the user, the information about the denylisted IP address is described as an URI.\n- ``first_appearence``: URI to the first appearance of the IP address in the different datasets used to obtain the risk score.\n- ``last_appearence``: URI to the last appearance of the IP address in the different datasets used to obtain the risk score.\n\n### Errors\nThe endpoint will return the following errors:\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nThe private IP addresses will be ignored, if any.\n\nWhen the `strict_parse` parameter is set to `true`, the endpoint will return the following errors:\n- a `400 Bad Request`.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'assess_ip_set_csv_v1_assess_ip_csv_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAssessmentCollectionOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the risk score of all IP address uploaded and other data signals.',
      tags: ['Data assessment'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strict_parse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
            }),
        }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(BodyAssessIpSetCsvV1AssessIpCsvPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assess/ip/:ip_address',
    describeRoute({
      description:
        "### What\nObtain a numerical score and a risk assessment of the IP address passed as argument.\n\n### Parameters\nThe only argument accepted in the query string is a public IPv4 or IPv6 addresses.\n\n### Result\nThe result contains two main sets of data:\n- The score is a number **between 0 and 99** describing the probability of the IP address being a malicious one, being **0** means that the IP address is not malicious and is not a threat. Being **99** means that the service behind the IP address is probably malicious an certainly a threat.\n\n- The list of information gathered from the IP address to obtain the score.\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``score``: The score of the IP address. It ranges from 0 to 99.\n- ``risk``: The risk of the IP address. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n- ``reason``: It's a human readable representation of the reason of the risk.\n- ``datasets``: The IP address was found in the these lists of datasets used to obtain the risk score. Datasets are described as a list of URIs.\n- ``sources``: The IP address was found in the these source lists at an specific time with a specific risk score. Sources are described as a list of URIs.\n- ``log``: The activity of the IP address in the different datasets used to obtain the risk score. The log is a URI reference.\n- ``asn``: The information about the Autonomous System (AS) of the IP address. The AS is described as an URI.\n- ``asn_prefix``: The information about the Autonomous System (AS) network prefix of the IP address. The prefix is described as an URI.\n- ``datacenter``: If the IP address is part of a datacenter pool, the information about the datacenter is described as an URI.\n- ``datacenter_prefix``: The information about the Datacenter network prefix of the IP address. The `asn_prefix` and `datacenter_prefix` can be the same, but it is not mandatory. The prefix is described as an URI.\n- ``denylisted``: If the IP address was denylisted by the user, the information about the denylisted IP address is described as an URI.\n- ``first_appearence``: URI to the first appearance of the IP address in the different datasets used to obtain the risk score.\n- ``last_appearence``: URI to the last appearance of the IP address in the different datasets used to obtain the risk score.\n\n### Errors\nThe endpoint will return the following errors:\n- a `400 Bad Request` error if the IP address is not public.\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'assess_ip_v1_assess_ip__ip_address__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPAssessmentOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get a risk score of the IP address and different data signals.',
      tags: ['Data assessment'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/ip/:ip_address',
    describeRoute({
      description:
        "### What\nObtain the IPv4 or IPv6 prefix and the Datacenter information of the IP address passed as a parameter.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``ip_address``: (Mandatory) The IPv4 or IPv6 address to be queried.\n\n### Result\n- The result is a JSON object with the following structure:\n    - ``self``: the URI to individual IPv4 prefix.\n    - ``datacenter_id``: the URI to query the full details of the Datacenter.\n    - ``score``: The risk score of the prefix. It ranges from 0 to 99.\n    - ``risk``: The risk of the prefix. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n    - ``min_score``: The minimum risk score of the prefix. It ranges from 0 to 99.\n    - ``max_score``: The maximum risk score of the prefix. It ranges from 0 to 99.\n    - ``ip_abuse_total``: The total number of IPs that have been reported as abuse in the range.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if the prefix information was not found.\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_IP_address_network_information_v1_datacenter_ip__ip_address__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatacenterPrefixOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the IPv4 or IPv6 prefix of the IP address given.',
      tags: ['Datacenter information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datacenter/prefix',
    describeRoute({
      description:
        "### What\nObtain the IPv4 or IPv6 prefix and the Datacenter information of the CIDR passed in the body as a POST method. This endpoint works around the problem of passing '/' addresses in the URI.\n\n### Parameters\nThe endpoint accepts only the following parameter in the body as a JSON object:\n- ``prefix``: (Mandatory) The CIDR v4 or v6 to be queried.\n\n### Result\n- The result is a JSON object with the following structure:\n    - ``self``: the URI to individual IPv4 prefix.\n    - ``datacenter_id``: the URI to query the full details of the Datacenter.\n    - ``score``: The risk score of the prefix. It ranges from 0 to 99.\n    - ``risk``: The risk of the prefix. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n    - ``min_score``: The minimum risk score of the prefix. It ranges from 0 to 99.\n    - ``max_score``: The maximum risk score of the prefix. It ranges from 0 to 99.\n    - ``ip_abuse_total``: The total number of IPs that have been reported as abuse in the range.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if the prefix information was not found.\n- a `422 Unprocessable Entity` error if the CIDR is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_datacenter_prefix_information_v1_datacenter_prefix_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatacenterPrefixOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the IPv4 or IPv6 prefix of the CIDR given.',
      tags: ['Datacenter information'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(BodyQueryDatacenterPrefixInformationV1DatacenterPrefixPostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id',
    describeRoute({
      description:
        "### What\nObtain the details of the Datacenter ID passed as a parameter.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``datacenter_id``: (Mandatory) The internal Datacenter ID to be queried.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``name``: the generic name of the Datacenter. The database takes the name from different sources, so it may be different from the real name.\n- ``description``: a full name of the Datacenter. It contains more details about the Datacenter.\n- ``source``: website of the company that owns the Datacenter.\n- ``asn``: the URI to the ASN of the Datacenter.\n- ``status``: the status of the Datacenter. It can be: `enabled` or `disabled`.\n- ``prefixes``: the URI to the list of prefixes that belong to the Datacenter.\n- ``score``: The risk score of the Datacenter. It ranges from 0 to 99.\n- ``risk``: The risk of the Datacenter. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if the Datacenter was not found.\n- a `422 Unprocessable Entity` error if the Datacenter is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_datacenter_v1_datacenter__datacenter_id__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatacenterOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the Datacenter details of datacente given.',
      tags: ['Datacenter information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ datacenter_id: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datacenter/:datacenter_id/prefixes',
    describeRoute({
      description:
        "### What\nObtain the full list of IPv4 and IPv6 prefixes of the Datacenter passed as a parameter.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``datacenter_id``: (Mandatory) The internal Datacenter ID to be queried.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``datacenter_id``: the URI to query the full details of the Datacenter.\n- ``prefixes_v4``: the list of IPv4 prefixes that belong to the Datacenter. Each element of the list is a JSON object with the following structure:\n\n    - ``self``: the URI to individual IPv4 prefix.\n    - ``datacenter_id``: the URI to query the full details of the Datacenter.\n    - ``score``: The risk score of the prefix. It ranges from 0 to 99.\n    - ``risk``: The risk of the prefix. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n    - ``min_score``: The minimum risk score of the prefix. It ranges from 0 to 99.\n    - ``max_score``: The maximum risk score of the prefix. It ranges from 0 to 99.\n    - ``ip_abuse_total``: The total number of IPs that have been reported as abuse in the range.\n\n- ``prefixes_v6``: the list of IPv6 prefixes that belong to the Datacenter. Each element of the list is a JSON object with the following structure:\n\n    - ``self``: the URI to individual IPv4 prefix.\n    - ``datacenter_id``: the URI to query the full details of the Datacenter.\n    - ``score``: The risk score of the prefix. It ranges from 0 to 99.\n    - ``risk``: The risk of the prefix. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n    - ``min_score``: The minimum risk score of the prefix. It ranges from 0 to 99.\n    - ``max_score``: The maximum risk score of the prefix. It ranges from 0 to 99.\n    - ``ip_abuse_total``: The total number of IPs that have been reported as abuse in the range.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if the Datacenter was not found.\n- a `422 Unprocessable Entity` error if the Datacenter number is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_datacenter_prefixes_list_v1_datacenter__datacenter_id__prefixes_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatacenterPrefixesOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the list of IPv4 and IPv6 prefixes of the Datacenter given.',
      tags: ['Datacenter information'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ datacenter_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dataset/ip',
    describeRoute({
      description:
        "### What\nObtain the list of all the datasets available in the platform. A dataset is a collection of different data sources that are related to a specific topic. The name of the dataset describes the specific topic.\n\n### Parameters\nNo parameters are required.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual status.\n- ``types``: a list of JSON objects with the following fields:\n    - ``self``: the URI to individual dataset information.\n    - ``type``: what type of dataset is this. The only allowed value is ``ip``.\n    - ``name``: the name of the dataset in human readable form.\n    - ``description``: a human readable long description of the dataset.\n    - ``status``: the status of the dataset. The only allowed value is ``ENABLED``.\n    - ``items``: the number of 'live' items in the dataset when the request is performed.\n\n### Errors\nIt will return the API Global errors described in the API description.",
      operationId: 'query_datataset_information_of_all_the_resource_types_v1_dataset_ip_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetTypeCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the list of all the datasets available in the platform.',
      tags: ['Platform datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dataset/ip/:name',
    describeRoute({
      description:
        "### What\nGet the detailed information of the dataset queried by the name. A dataset is a collection of different data sources that are related to a specific topic. The name of the dataset describes the specific topic.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``name``: (Mandatory) The code name that identifies uniquely the dataset in the platform. It must be composed of uppercase letters, numbers and underscores.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to individual dataset information.\n- ``type``: what type of dataset is this. The only allowed value is ``ip``.\n- ``name``: the name of the dataset in human readable form.\n- ``description``: a human readable long description of the dataset.\n- ``status``: the status of the dataset. The only allowed value is ``ENABLED``.\n- ``items``: the number of 'live' items in the dataset when the request is performed.\n\n### Errors\n- a `404 Not Found` error if the dataset code name was not found.\n- a `422 Unprocessable Entity` error if dataset code name does not follow the naming convention.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'query_datataset_information_of_the_resource_type_v1_dataset_ip__name__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetTypeOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the detailed information of the dataset queried.',
      tags: ['Platform datasets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/denylist/private',
    describeRoute({
      description:
        '### What\nCreates a new denylist with the information given and binded to the current user. The parameters are:\n - name\n - description\n - tags\n - expiry\n - Time to Live (TTL)\n - Resource Type (`CIDR`, `AS`, `COUNTRY`, `CONTINENT`, `DATACENTER_ID` and `USER AGENT`)\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request will immediately return a 202 Accepted response. The operation will also return the UUID of the list.\n\n### Parameters\nIn the query string the ID of the private deny list to delete.\n\nIn the body the following parameters:\n- ``name``: A human readable name of the list.\n- ``description``: A long detailed information about what the list contains and how it is used.\n- ``tags``: A list of tags that describe the list.\n- ``ttl``: (Optional) The Time To Live of the list, in seconds. If it does not exist, it will never expire.\n- ``resource_type``: The type of resource that the list contains. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT``,    ``DATACENTER_ID`` or ``USER AGENT``.\n\n### Result\nIt should always return a 202 Accepted response with the UUID of the new list in the body.\n\n### Errors\n\n- If the information is not valid, it will return a `422` (Unprocessable Entity) error.\n- If the ttl is negative, it will return a `400` (Bad Request) error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'create_private_denylist_of_the_user_v1_denylist_private_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID()))),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Creates a new private denylist binded to the user.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(BodyCreatePrivateDenylistOfTheUserV1DenylistPrivatePostSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/all',
    describeRoute({
      description:
        '### What\nObtain the set of private deny lists of the user available in the service. These lists are different datasets:\n- Lists that are part of the automatically reported data from the Report IP, focused on honeypots and automaticreporting from external sources. The name is `External sources reported CIDRs`.\n- Lists that are part of the automatically denylisted by the Threat Jammer service. The name is `Default denylist`.\n- Lists that are created by the user.\n\n### Parameters\nNo parameters\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as a denylist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED`` it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_all_private_denylists_v1_denylist_private_all_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of private denylists of the user.',
      tags: ['Denylist data query and management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/all/:resource_type',
    describeRoute({
      description:
        '### What\nObtain the set of private deny lists of the user available in the service filtering by resource type. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``\n\n These lists are different datasets:\n- Lists that are part of the automatically reported data from the Report IP, focused on honeypots and automaticreporting from external sources. The name is `External sources reported CIDRs`. The resource type is ``CIDR``.\n- Lists that are part of the automatically denylisted by the Threat Jammer service. The name is `Default denylist`. The resource type is ``CIDR``.\n- Lists that are created by the user.\n\n### Parameters\nThe ``resource type`` to filter. The values can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as a denylist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED`` it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\n- If the resource type is not valid, it will return a ``422`` (Unprocessable Entity) error.\n\nIt will also return the API Global errors described in the API description.',
      operationId:
        'get_all_private_denylists_by_resource_type_v1_denylist_private_all__resource_type__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PrivateAclGroupListCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of private denylists of the user by resource type.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/ip/:address',
    describeRoute({
      description:
        '### What\nObtain the list of all the different denylists where the IP address entered by the user. The denylisted forbidden datasets are the ones submitted manually by the user from files or indidual items.\n\n### Parameters\nThe endpoint accepts the `address` parameter as query string.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual status.\n- ``cidrs``: the URI of the lists of CIDRs where the IP was found.\n- ``country``: the URIs where the lists of countries where the IP address was found\n- ``continent``: the URI where the continent where the IP address was found.\n- ``asn``: the URIs where the list of continents of the ASN where the IP address was found.\n- ``datacenter``: the URIs of the lists of datacenters where the IP address was found. If not found, the result is an empty string.\n- ``reported``: the URI of the information of the IP address reported by the user.\n\n### Errors\n- a `422 Unprocessable Entity` error if the IP address was malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_resource_denylists_v1_denylist_private_ip__address__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AclListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the different denylists where the IP address was found.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id',
    describeRoute({
      description:
        '### What\nObtain the details of the private deny list of the user available in the service.\n\n### Parameters\nPass the private denylist ID as query parameter.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to individual information of the list.\n- ``name``: A human readable name of the list.\n- ``description``: A long detailed information about what the list contains and how it is used.\n- ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n- ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n- ``created_at``: Unix timestamp in seconds when the list was created.\n- ``updated_at``: Unix timestamp in seconds when the list was updated.\n- ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n- ``origins``: list of websites that are using the list as a denylist.\n    - ``self``: the URI to all the list of origins.\n    - ``lists``: list of lists that the origin is using.\n        - ``self``: the URI to the individual information of the list.\n        - ``origin``: the protocol and domain of the website that is using the list.\n        - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED`` it means that the list is not available anymore if not renewed.\n        - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n        - ``created_at``: Unix timestamp in seconds when the list was created.\n        - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\n- If the deny list is not a valid UUID, it will return a ``422`` (Unprocessable Entity) error.\n- If the private denylist ID does not exist, it will return a ``404`` (Not found) error.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'get_single_denylist_v1_denylist_private__denylist_id__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateAclGroupListOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the details of a specific private denylist of the user.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id',
    describeRoute({
      description:
        '### What\nUpdates the information that describes the denylist of the user in the system. The parameters that can be modified are:\n - name\n - description\n - tags\n - expiry\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request will immediately return a 202 Accepted response.\n\nThe default lists ``External sources reported CIDRs`` and ``Default denylist`` cannot be updated.\n\n### Parameters\nIn the query string the ID of the private deny list to delete.\n\nIn the body the following parameters:\n- ``name``: (Optional) A human readable name of the list.\n- ``description``: (Optional) A long detailed information about what the list contains and how it is used.\n- ``tags``: (Optional) A list of tags that describe the list.\n- ``expiry``: (Optional) Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\n- If the list does not exist, it will return a `404` (Not found) error.\n- If the list is a default list, it will return a `403` (Forbidden) error.\n- If the deny list is not a valid UUID, it will return a `422` (Unprocessable Entity) error.\n- If the expiry is not a valid timestamp, it will return a `422` (Unprocessable Entity) error.\n- If the expiry is in the past, it will return a `400` (Bad Request) error.\n- If the name is not a string, it will return a `422` (Unprocessable Entity) error.\n- If the description is not a string, it will return a `422` (Unprocessable Entity) error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'update_private_denylist_of_the_user_v1_denylist_private__denylist_id__put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update the information of an existing private denylist of the user.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyUpdatePrivateDenylistOfTheUserV1DenylistPrivateDenylistIdPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id',
    describeRoute({
      description:
        '### What\nDelete all the bindings between a user and a private denylist. This will remove the content of the denylist, the denylist from the user and also all the origins that are using the denylist.\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request willimmediately return a 202 Accepted response.\n\nThe default lists ``External sources reported CIDRs`` and ``Default denylist`` cannot be deleted, but can be emptied. Please refer to the documentation to delete the content.\n\n### Parameters\nIn the query string the ID of the private deny list to delete.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\n- If the list does not exist, it will return a `404` (Not found) error.\n- If the list is a default list, it will return a `403` (Forbidden) error.\n- If the deny list is not a valid UUID, it will return a `422` (Unprocessable Entity) error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'delete_the_denylist_v1_denylist_private__denylist_id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete all the bindings between a user and a private denylist.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/private/:denylist_id/content',
    describeRoute({
      description:
        '### What\nReturns the content of the private denylist of the user. The content can be CIDRs, ASNs, countries, continents or    datacenter IDs.\n\n### Parameters\nPass the private denylist ID as query parameter.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to the content of the list.\n- ``cidrs``: (Optional) list of CIDRs in the list.\n- ``asns``: (Optional) list of ASNs in the list.\n- ``countries``: (Optional) list of countries in the list.\n- ``continents``: (Optional) list of continents in the list.\n- ``datacenters``: (Optional) list of datacenters in the list.\n\n### Errors\n\n- If the deny list is not a valid UUID, it will return a ``422`` (Unprocessable Entity) error.\n- If the private denylist ID does not exist, it will return a ``404`` (Not found) error.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'get_denylist_content_v1_denylist_private__denylist_id__content_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrivateAclListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the content of a private denylist of the user.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/content',
    describeRoute({
      description:
        "### What\nAdd or remove content of a private denylist of the user. The content can be CIDRs, ASNs, countries, continents or datacenter IDs.\n\n The number of elements allowed in all the lists are limited depending on the plan of the user:\n- Free: 100 elements\n- Basic: 1000 elements\n- Premium: 10000 elements\n\n### Parameters\nPass the private denylist ID as query parameter.\n\nIn the body the following parameters:\n- ``append``: (Optional) Add CIDRs, ASNs, countries, continents or datacenter IDs to add to the list. It's not possible to mix different resource types in the same list.\n- ``remove``: (Optional) Extract CIDRs, ASNs, countries, continents or datacenter IDs to add to the list. It's not possible to mix different resource types in the same list.\n\n\n### Result\nIf successful, it will return a ``202`` (Accepted) response with an empty body. The operation is asynchronous,and can take several seconds to complete.\n\n### Errors\n\n- If the deny list is not a valid UUID, it will return a ``422`` (Unprocessable Entity) error.\n- If the private denylist ID does not exist, it will return a ``404`` (Not found) error.\n- If the ``append`` or ``remove`` parameters are not processable, it will return a ``422`` (Unprocessable Entity) error.\n- If the number of elements in the lists is over the limit, it will return a ``413`` (Payload Too Large) error.\n\nIt will also return the API Global errors described in the API description.",
      operationId:
        'update_private_content_of_the_denylist_of_the_user_v1_denylist_private__denylist_id__content_put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Add or remove content of a private denylist of the user.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyUpdatePrivateContentOfTheDenylistOfTheUserV1DenylistPrivateDenylistIdContentPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/private/:denylist_id/content',
    describeRoute({
      description:
        '### What\nDelete all the content of a private denylist of the user. This will remove all the elements, and there is no way to recover them.\n\n### Parameters\nPass the private denylist ID as query parameter.\n\n### Result\nIf successful, it will return a ``202`` (Accepted) response with an empty body. The operation is asynchronous,and can take several seconds to complete.\n\n### Errors\n\n- If the deny list is not a valid UUID, it will return a ``422`` (Unprocessable Entity) error.\n- If the private denylist ID does not exist, it will return a ``404`` (Not found) error.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'delete_the_denylist_content_v1_denylist_private__denylist_id__content_delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete all the content of a private denylist of the user.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/private/:denylist_id/origin',
    describeRoute({
      description:
        '### What\nChange the status of the origin of a deny list to ``ACTIVE``, ``INACTIVE`` or ``DELETED``.\n\nAn ``ACTIVE`` origin will apply the deny list to the protocol and domain of the origin. An origin can be created and activated simply toogling the ``ACTIVE`` status. As an optional parameter it can be provided an ``ttl`` or Time To Live parameter of the origin in the list in seconds. After the TTL expires, the origin will be removed from the list.  If the TTL is not provided, the origin will never expire.\n\nAn ``INACTIVE`` origin will not apply the deny list to the protocol and domain of the origin.\n\nA ``DELETED`` origin will be removed from the list. It will not be used by the service anymore. The user can activate it again with the ``ACTIVE`` status.\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request will  immediately return a 202 Accepted response.\n\n*This operation is not available in the Freemium plan.*\n\n### Parameters\nIn the query string the ID of the deny list to change the status.\nIn the body the JSON object with the following fields:\n- ``origin``: The protocol and domain of the origin. It can be ``http://example.com`` or ``https://example.com``.\n- ``status``: The status of the list. It can be ``ACTIVE``, ``INACTIVE`` or ``DELETED``.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\nIf the status is not ``ACTIVE`` or ``INACTIVE``, it will return a 422 error.\nIf the TTL is negative in the past, it will return a 422 error.\nIf the deny list is not a valid UUID, it will return a 422 error.\nIf the origin is not a valid URL, it will return a 400 error.\nIf the denylist is not active, it will returna 409 error.\nIf the origin is not found in the set owned by the user, it will return a 404 error.\n\nIt will return the API Global errors described in the API description.',
      operationId:
        'change_status_of_the_origin_denylist_v1_denylist_private__denylist_id__origin_put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Toogle the status of the origin in a deny list.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheOriginDenylistV1DenylistPrivateDenylistIdOriginPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/all',
    describeRoute({
      description:
        '### What\nObtain the set of public deny lists available in the service and also which ones are already selected by the user and wich ones are not.\n\n### Parameters\nNo parameters\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``    it means that the list is not available anymore if not renewed.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\nIf the list is already selected by the user, the JSON object will also contain the following fields:\n- ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n- ``origins``: list of websites that are using the list as an denylist.\n    - ``self``: the URI to all the list of origins.\n    - ``lists``: list of lists that the origin is using.\n        - ``self``: the URI to the individual information of the list.\n        - ``origin``: the protocol and domain of the website that is using the list.\n        - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``        it means that the list is not available anymore if not renewed.\n        - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n        - ``created_at``: Unix timestamp in seconds when the list was created.\n        - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_all_public_denylists_v1_denylist_public_all_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of public denylists.',
      tags: ['Denylist data query and management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/all/:resource_type',
    describeRoute({
      description:
        '### What\nObtain the set of public deny lists available in the service and also which ones are already selected by the user and wich ones are not filtering by the resource type.\n\n### Parameters\nThe ``resource type`` to filter. The values can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``    it means that the list is not available anymore if not renewed.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\nIf the list is already selected by the user, the JSON object will also contain the following fields:\n- ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n- ``origins``: list of websites that are using the list as an denylist.\n    - ``self``: the URI to all the list of origins.\n    - ``lists``: list of lists that the origin is using.\n        - ``self``: the URI to the individual information of the list.\n        - ``origin``: the protocol and domain of the website that is using the list.\n        - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``        it means that the list is not available anymore if not renewed.\n        - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n        - ``created_at``: Unix timestamp in seconds when the list was created.\n        - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId:
        'get_all_public_denylists_by_resource_type_v1_denylist_public_all__resource_type__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of public denylists by resource type.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/ip/:address',
    describeRoute({
      description:
        '### What\nObtain the list of all the different public denylists where the IP address entered by the user is. The public denylists are the ones activated by the user, but managed by Threatjammer administrators.\n\n### Parameters\nThe endpoint accepts the `address` parameter as query string.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual status.\n- ``cidrs``: the URI of the lists of CIDRs where the IP was found.\n- ``country``: the URIs where the lists of countries where the IP address was found\n- ``continent``: the URI where the continent where the IP address was found.\n- ``asn``: the URIs where the list of continents of the ASN where the IP address was found.\n- ``datacenter``: the URIs of the lists of datacenters where the IP address was found. If not found, the result is an empty string.\n\n### Errors\n- a `422 Unprocessable Entity` error if the IP address was malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_resource_denylists_v1_denylist_public_ip__address__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AclListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the different public denylists where the IP address was found.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
              ),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/owned',
    describeRoute({
      description:
        '### What\nObtain the set of public deny lists available in the service selected by the user.\n\n### Parameters\nNo parameters\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``    it means that the list is not available anymore if not renewed.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as an denylist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``            it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_public_denylists_owned_by_the_user_v1_denylist_public_owned_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of owned denylists.',
      tags: ['Denylist data query and management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/owned/:resource_type',
    describeRoute({
      description:
        '### What\nObtain the set of public deny lists selected by the user and wich ones are not filtering by the resource type.\n\n### Parameters\nThe ``resource type`` to filter. The values can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to the status of all the lists.\n- ``lists``: a list of JSON objects with the available lists:\n    - ``self``: the URI to individual information of the list.\n    - ``name``: A human readable name of the list.\n    - ``description``: A long detailed information about what the list contains and how it is used.\n    - ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n    - ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n    - ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``    it means that the list is not available anymore if not renewed.\n    - ``created_at``: Unix timestamp in seconds when the list was created.\n    - ``updated_at``: Unix timestamp in seconds when the list was updated.\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as an denylist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``            it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIt will return the API Global errors described in the API description.',
      operationId:
        'get_all_owned_denylists_by_resource_type_v1_denylist_public_owned__resource_type__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the set of public denylists of a user by resource type.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_type: Schema.Literals([
            'cidr',
            'country',
            'continent',
            'as',
            'datacenter',
            'useragent',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/public/:denylist_id',
    describeRoute({
      description:
        '### What\nObtain the details of an deny list available in the service.\n\n### Parameters\nNo parameters\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual information of the list.\n- ``name``: A human readable name of the list.\n- ``description``: A long detailed information about what the list contains and how it is used.\n- ``resource_type``: The type of the list. It can be ``CIDR``, ``AS``, ``COUNTRY``, ``CONTINENT`` or ``DATACENTER_ID``.\n- ``list_type``: The type of the list. It can be ``ALLOW`` or ``DENY``.\n- ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``it means that the list is not available anymore if not renewed.\n- ``created_at``: Unix timestamp in seconds when the list was created.\n- ``updated_at``: Unix timestamp in seconds when the list was updated.\n\nIf the list is already selected by the user, the JSON object will also contain the following fields:\n    - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n    - ``origins``: list of websites that are using the list as an denylist.\n        - ``self``: the URI to all the list of origins.\n        - ``lists``: list of lists that the origin is using.\n            - ``self``: the URI to the individual information of the list.\n            - ``origin``: the protocol and domain of the website that is using the list.\n            - ``status``: the status of the list. It can be ``ACTIVE`` or ``INACTIVE`` or ``EXPIRED``. If the list is ``EXPIRED``            it means that the list is not available anymore if not renewed.\n            - ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n            - ``created_at``: Unix timestamp in seconds when the list was created.\n            - ``updated_at``: Unix timestamp in seconds when the list was updated.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_single_denylist_v1_denylist_public__denylist_id__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublicAclGroupListOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the details of the denylist.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id',
    describeRoute({
      description:
        '### What\nChange the status of an deny list to ``ACTIVE`` or ``INACTIVE``. An ``INACTIVE`` list will not be used by the service. An ``ACTIVE`` list will be used by the service. As an optional parameter it can be provided an ``expiry`` date in seconds since epoch. If not provided, the list will never expire.\n\n This is an asynchronous operation. It can take several seconds until the operation completes, but the request will  immediately return a 202 Accepted response.\n\n### Parameters\nIn the query string the ID of the deny list to change the status.\nIn the body the JSON object with the following fields:\n- ``status``: The status of the list. It can be ``ACTIVE`` or ``INACTIVE``.\n- ``expiry``: Unix timestamp in seconds when the list will expire. If it does not exist, it will never expire.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\nIf the status is not ``ACTIVE`` or ``INACTIVE``, it will return a 422 error.\nIf the expiry is not a valid timestamp, it will return a 422 error.\nIf the deny list is not a valid UUID, it will return a 422 error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'change_status_of_the_denylist_v1_denylist_public__denylist_id__put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Toogle the status of an deny list.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(BodyChangeStatusOfTheDenylistV1DenylistPublicDenylistIdPutSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/public/:denylist_id',
    describeRoute({
      description:
        '### What\nDelete all the bindings between a user and an denylist. This will remove the denylist from the user and also all the origins that are using the denylist.\n\n This is an asynchronous operation. It can take several seconds until the operation completes, but the request will  immediately return a 202 Accepted response.\n\n### Parameters\nIn the query string the ID of the deny list to change the status.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\nIf the deny list is not a valid UUID, it will return a 422 error.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'delete_the_denylist_v1_denylist_public__denylist_id__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete all the bindings between a user and an denylist.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/denylist/public/:denylist_id/origin',
    describeRoute({
      description:
        '### What\nChange the status of the origin of a deny list to ``ACTIVE``, ``INACTIVE`` or ``DELETED``.\n\nAn ``ACTIVE`` origin will apply the deny list to the protocol and domain of the origin. An origin can be created and activated simply toogling the ``ACTIVE`` status. As an optional parameter it can be provided an ``ttl`` or Time To Live parameter of the origin in the list in seconds. After the TTL expires, the origin will be removed from the list.  If the TTL is not provided, the origin will never expire.\n\nAn ``INACTIVE`` origin will not apply the deny list to the protocol and domain of the origin.\n\nA ``DELETED`` origin will be removed from the list. It will not be used by the service anymore. The user can activate it again with the ``ACTIVE`` status.\n\nThis is an asynchronous operation. It can take several seconds until the operation completes, but the request will  immediately return a 202 Accepted response.\n\n*This operation is not available in the Freemium plan.*\n\n### Parameters\nIn the query string the ID of the deny list to change the status.\nIn the body the JSON object with the following fields:\n- ``origin``: The protocol and domain of the origin. It can be ``http://example.com`` or ``https://example.com``.\n- ``status``: The status of the list. It can be ``ACTIVE``, ``INACTIVE`` or ``DELETED``.\n\n### Result\nIt should always return a 202 Accepted response with an empty body.\n\n### Errors\n\nIf the list does not exist, it will return a 404 error.\nIf the status is not ``ACTIVE`` or ``INACTIVE``, it will return a 422 error.\nIf the TTL is negative in the past, it will return a 422 error.\nIf the deny list is not a valid UUID, it will return a 422 error.\nIf the origin is not a valid URL, it will return a 400 error.\nIf the denylist is not active, it will returna 409 error.\nIf the origin is not found in the set owned by the user, it will return a 404 error.\n\nIt will return the API Global errors described in the API description.',
      operationId:
        'change_status_of_the_origin_denylist_v1_denylist_public__denylist_id__origin_put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Toogle the status of the origin in a deny list.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ denylist_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BodyChangeStatusOfTheOriginDenylistV1DenylistPublicDenylistIdOriginPutSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/reported/ip',
    describeRoute({
      description:
        '### What\nObtain the list of all the IPv4 or IPv6 addresses that have been automatically reported by the user. A user can report automatically an IP address with the asynchronous API. The reported IP addresses differ from the ones managed with the endpoint ``/v1/denylist/private/ip/%s``. As a rule of thumb,\n the reported IP addresses are the ones submitted by devices like honeypots, firewalls, log engines, etc. The denylisted IP addresses are the ones submitted manually by the user from files or indidual items.\n\n### Parameters\nThe endpoint accepts the following parameters in the query string:\n- ``dataset``: (Optional) Name of the dataset to filter the query. If not given, then all datasets are queried. If given, then only the changes logged in the given dataset are returned. The list of datasets is obtained from the ``/v1/dataset/ip`` endpoint.\n- ``reported_before``: (Optional) The UNIX timestamp in milliseconds of the earliest reported date to be included in the query. If not given, then the earliest date is current time.\n- ``reported_after``: (Optional) The UNIX timestamp in milliseconds of the oldest reported date to be included in the query. If not given, then the oldest date is the first event logged.\n- ``expires_before``: (Optional) The UNIX timestamp in milliseconds of the earliest expiry date to be included in the query. If not given, then the earliest date is current time.\n- ``expires_after``: (Optional) The UNIX timestamp in milliseconds of the oldest expiry date to be included in the query. If not given, then the oldest date is the first event logged.\n- ``greater_than``: (Optional) Restricts the result displaying only the IP addresses reported more times than the given value. It must be an integer greater than 0.\n- ``less_than``: (Optional) Restricts the result displaying only the IP addresses reported less times than the given value. It must be an integer greater than 0.\n- ``ip_protocol_version``: (Optional) Restricts the result displaying only the IP addresses with the given IP protocol version. Values are: ALL, IPV4, IPV6. If not given, then all IP addresses are returned.\n- ``output_format``: (Optional) The format of the output. Values are: JSON, CSV, AWS-WAF. If not given, then the default format is JSON. AWS-WAF is the format used by AWS WAF to import ipsets in the service. You can find more information about AWS WAF import [here](https://docs.aws.amazon.com/waf/latest/APIReference/API_CreateIPSet.html).\n\n### Result\nThe result is a JSON object with a list of the following JSON objects:\n- ``self``: the URI to individual status.\n- ``addresses``: a list of JSON objects with the following fields:\n    - ``self``: the URI to individual reported IP information.\n    - ``last_report``: Unix timestamp in milliseconds when the IP address was last reported.\n    - ``expiry``: Unix timestamp in milliseconds when the IP address will expire and be removed.\n    - ``total_reports``: Total number of reports for the IP address.\n    - ``protocol``: IP protocol version of the IP address. Same value as the ``ip_protocol_version`` parameter if given.\n    - ``dataset``: Name of the dataset where the IP address was reported. Must be a value from the ``/v1/dataset/ip`` endpoint.\n    - ``tags``: A list of strings with the tags associated to the IP address at the origin device. It helps to classify the origin of the report.\n\n### Errors\n- a `400 Bad Request` error if any timestamp is in the future.\n- a `400 Bad Request` error if the dataset is not a string that can have numbers, upper and lower case letters, and underscores.\n- a `404 Not Found` error if the dataset was not found.\n- a `422 Unprocessable Entity` error if some of the parameters are malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_all_the_ip_addresses_reported_by_the_user_v1_denylist_reported_ip_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPListCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the list of automatically reported IP addresses by the user.',
      tags: ['Denylist data query and management'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)).annotate({
              description:
                'The dataset list type to filter for. Must be uppercase, numbers and underscore',
            }),
          ),
          reported_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses reported before `reported_before`. It must be a UNIX timestamp in seconds.',
              }),
          ),
          reported_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses reported after `reported_after`. It must be a UNIX timestamp in seconds.',
              }),
          ),
          expires_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses that will expire before `expires_before`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
              }),
          ),
          expires_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses that will expire after `expires_after`. It must be a UNIX timestamp in seconds greater than the current UNIX timestamp.',
              }),
          ),
          greater_than: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses reported more times than `greater_than`. It must be an integer greater than 0.',
              }),
          ),
          less_than: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Restricts the result displaying only the IP addresses reported less times than `less_than`. It must be an integer greater than 1.',
              }),
          ),
          ip_protocol_version: Schema.Literals(['ALL', 'IPV4', 'IPV6'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL')))
            .annotate({
              description:
                'Restrict the result displaying the IP protocol version requested (IPV4 or IPV6) or both (ALL). Some output formats MUST filter by IP protocol version first.',
            }),
          output_format: Schema.Literals(['JSON', 'CSV', 'AWS-WAF'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('JSON')))
            .annotate({ description: 'The output format of the datasets.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/reported/ip/all',
    describeRoute({
      description:
        '### What\nDelete all the IP addresses that have been automatically reported by the user. This option cannot be reverted.\n\n### Parameters\nNo parameters are required.\n\n### Result\nA successful result is an empty response with the the HTTP status code ``204 No Content``.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId:
        'delete_all_ip_addresses_reported_by_the_user_v1_denylist_reported_ip_all_delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete all the automatically reported IP addresses by the user.',
      tags: ['Denylist data query and management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/denylist/reported/ip/:ip_address',
    describeRoute({
      description:
        '### What\nObtain the details of an IPv4 or IPv6 addresses that have been automatically reported by the user. A user can report automatically an IP address with the asynchronous API. The reported IP address differs from the ones managed with the endpoint ``/v1/denylist/private/ip/%s``. As a rule of thumb,\n the reported IP addresses are the ones submitted by devices like honeypots, firewalls, log engines, etc. The denylisted IP addresses are the ones submitted manually by the user from files or indidual items.\n\n### Parameters\nThe endpoint accepts the following parameters in the path:\n- ``ip_address``: (Mandatory) The public IPv4 or IPv6 addresses to be queried.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to individual reported IP information.\n- ``last_report``: Unix timestamp in milliseconds when the IP address was last reported.\n- ``expiry``: Unix timestamp in milliseconds when the IP address will expire and be removed.\n- ``total_reports``: Total number of reports for the IP address.\n- ``protocol``: IP protocol version of the IP address. Values can be IPV4 or IPV6.\n- ``dataset``: Name of the dataset where the IP address was reported. Must be a value from the ``/v1/dataset/ip`` endpoint.\n- ``tags``: A list of strings with the tags associated to the IP address at the origin device. It helps to classify the origin of the report.\n\n### Errors\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId:
        'query_an_ip_addresses_reported_by_the_user_v1_denylist_reported_ip__ip_address__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IPListOutputSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the details of an automatically reported IP addresses by the user.',
      tags: ['Denylist data query and management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/denylist/reported/ip/:ip_address',
    describeRoute({
      description:
        '### What\nDelete an IP address that was automatically reported by the user. This option cannot be reverted.\n\n### Parameters\nThe endpoint accepts the following parameters in the path:\n- ``ip_address``: (Mandatory) The public IPv4 or IPv6 addresses to be deleted.\n\n### Result\nA successful result is an empty response with the the HTTP status code ``204 No Content``.\n\n### Errors\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId:
        'delete_an_ip_address_reported_by_the_user_v1_denylist_reported_ip__ip_address__delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete the automatically reported IP address by the user.',
      tags: ['Denylist data query and management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo',
    describeRoute({
      description:
        '### What\nGet the geo location data of all the IP addresses passed as argument. This information includes:\n- Latitude and longitude\n- Time zone\n- Accuracy radius\n- Postal code\n- City name\n- Region\n- Country\n- Country of the service provider\n- Continent\n- Reverse PTR hostnames\n\n### Parameters\nA list of public IPv4 or IPv6 addresses is required in the body of the request.\n\n### Result\nThe result contains a list of the result for each IP address, with the following data set:\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``accuracy_radius``:  The radius in kilometers around the specified location where the IP address is likely to be.\n- ``asn_country_iso_code``: The ISO code of the country of the Autonomous System (AS) owner of the IP address.\n- ``city_geoname_code``:``: City geoname code. The geoname code by [GeoNames](https://en.wikipedia.org/wiki/GeoNames) is a unique identifier assigned to each geographical point on the globe.\n- ``city_name``:``: City name, in english. The developer can use the geoname code to localize the name of the city.\n- ``continent_code``: The continent code. It can be any of the following: AF, AN, AS, EU, NA, OC, SA.\n- ``country_iso_code``: The country ISO 3166-1 alpha-2 code.\n- ``hostnames``: The list of hostnames associated with the IP address obtained from the reverse DNS lookup.\n- ``latitude``: The latitude of the geolocation.\n- ``longitude``: The longitude of the geolocation.\n- ``postal_code``:``: The postal code of the city.\n- ``region_geoname_code``:``: The geoname code of the region.\n- ``region_name``:``: The region name, in english. The developer can use the geoname code to localize the name of the region.\n- ``time_zone``: The name of the time zone.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nThe private IP addresses will be ignored, if any.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'geolocate_ip_set_v1_geo_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GeoIPCollectionOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the geolocation data of the IP addresses set.',
      tags: ['Geolocation'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(500),
          Schema.isUnique(),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/geo/csv',
    describeRoute({
      description:
        "### What\nGet the geo location data of all the IP addresses uploaded in a text file. This information includes:\n- Latitude and longitude\n- Time zone\n- Accuracy radius\n- Postal code\n- City name\n- Region\n- Country\n- Country of the service provider\n- Continent\n- Reverse PTR hostnames\n\n### Parameters\n- A text file with a list of public IPv4 or IPv6 addresses.\n- A header `Content-Type: multipart/form-data` is required.\n- (optional) in the query string the parameeter `strict_parse`: If set to `true`, no malformed IP addresses allowed, returning an error. If set to `false`, malformed IP addresses will be ignored.\n\nExample:\n```\ncurl -X 'POST' \\\n  'https://dublin.api.threatjammer.com/v1/geo/csv[?strict_parse=true|false]' \\\n  -H 'accept: application/json' \\\n  -H 'Authorization: Bearer YOUR_API_KEY' \\\n  -H 'Content-Type: multipart/form-data' \\\n  -F 'csv_file=@YOUR_TEXT_FILE;type=text/csv'\n```\n\n### Result\nThe result contains a list of the result for each IP address, with the following data set:\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``accuracy_radius``:  The radius in kilometers around the specified location where the IP address is likely to be.\n- ``asn_country_iso_code``: The ISO code of the country of the Autonomous System (AS) owner of the IP address.\n- ``city_geoname_code``:``: City geoname code. The geoname code by [GeoNames](https://en.wikipedia.org/wiki/GeoNames) is a unique identifier assigned to each geographical point on the globe.\n- ``city_name``:``: City name, in english. The developer can use the geoname code to localize the name of the city.\n- ``continent_code``: The continent code. It can be any of the following: AF, AN, AS, EU, NA, OC, SA.\n- ``country_iso_code``: The country ISO 3166-1 alpha-2 code.\n- ``hostnames``: The list of hostnames associated with the IP address obtained from the reverse DNS lookup.\n- ``latitude``: The latitude of the geolocation.\n- ``longitude``: The longitude of the geolocation.\n- ``postal_code``:``: The postal code of the city.\n- ``region_geoname_code``:``: The geoname code of the region.\n- ``region_name``:``: The region name, in english. The developer can use the geoname code to localize the name of the region.\n- ``time_zone``: The name of the time zone.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nThe private IP addresses will be ignored, if any.\n\nWhen the `strict_parse` parameter is set to `true`, the endpoint will return the following errors:\n- a `400 Bad Request`.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'assess_ip_set_csv_v1_geo_csv_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GeoIPCollectionOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the geolocation data of all the IP addresses uploaded.',
      tags: ['Geolocation'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strict_parse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'When `true`, if any IP address entry in the file is malformed, the assessment is canceled. If `false`, the malformed IP addresses are ignored. Default is `false`.',
            }),
        }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(BodyAssessIpSetCsvV1GeoCsvPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/geo/:ip_address',
    describeRoute({
      description:
        '### What\nGet the geo location data of the IP address passed as argument. This information includes:\n- Latitude and longitude\n- Time zone\n- Accuracy radius\n- Postal code\n- City name\n- Region\n- Country\n- Country of the service provider\n- Continent\n- Reverse PTR hostnames\n\n\n### Parameters\nThe only argument accepted in the query string is a public IPv4 or IPv6 addresses.\n\n### Result\nThe result contains the following set of data:\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``accuracy_radius``:  The radius in kilometers around the specified location where the IP address is likely to be.\n- ``asn_country_iso_code``: The ISO code of the country of the Autonomous System (AS) owner of the IP address.\n- ``city_geoname_code``:``: City geoname code. The geoname code by [GeoNames](https://en.wikipedia.org/wiki/GeoNames) is a unique identifier assigned to each geographical point on the globe.\n- ``city_name``:``: City name, in english. The developer can use the geoname code to localize the name of the city.\n- ``continent_code``: The continent code. It can be any of the following: AF, AN, AS, EU, NA, OC, SA.\n- ``country_iso_code``: The country ISO 3166-1 alpha-2 code.\n- ``hostnames``: The list of hostnames associated with the IP address obtained from the reverse DNS lookup.\n- ``latitude``: The latitude of the geolocation.\n- ``longitude``: The longitude of the geolocation.\n- ``postal_code``:``: The postal code of the city.\n- ``region_geoname_code``:``: The geoname code of the region.\n- ``region_name``:``: The region name, in english. The developer can use the geoname code to localize the name of the region.\n- ``time_zone``: The name of the time zone.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `400 Bad Request` error if the IP address is not public.\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'geolocate_ip_v1_geo__ip_address__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GeoIPOutputSchema)) },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the geo location data of the IP address.',
      tags: ['Geolocation'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip_address: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/id/:logchange_id',
    describeRoute({
      description:
        "### What\nObtain the full detail of a specific log change.\n\n### Parameters\nThe endpoint accepts only the following parameters in the path:\n- ``logchange_id``: (Mandatory) A unique integer of the change event log.\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``cidr``: The CIDR affected by the change.\n- ``score``: The score of the IP address when the event happened. It ranges from 0 to 99.\n- ``risk``: The risk of the IP address when the event happened. The allowed values are: LOW, MEDIUM, HIGH. It's a human readable representation of the score.\n- ``dataset``: The URI of the dataset where the change was logged.\n- ``source``: The URI of the data source where the change was found.\n- ``lapse``: The time elapsed between the event found and the moment the source was queried. The possible values are: 1H, 6H, 12H, 1D, 7D, 30D, 90D, 180D, 365D.\n- ``action``: The action that was performed on the IP address. The allowed values are: ADD, DELETE.\n- ``timestamp``: The UNIX timestamp in milliseconds when the change was logged.\n\n\n### Errors\nThe endpoint will return the following errors:\n- a `404 Not Found` error if there is no event in the log with the ``logchange_ID`` given.\n- a `422 Unprocessable Entity` error if the ``logchange_ID`` is malformed.\n\nIt will also return the API Global errors described in the API description.",
      operationId: 'log_change_id_v1_log_ip_id__logchange_id__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IPLogOutputSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get a log event.',
      tags: ['Data logging'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logchange_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/log/ip/:ip_address',
    describeRoute({
      description:
        '### What\nObtain a list of changes logged in the different datasets of the IP address given.\n\n### Parameters\nThe endpoint accepts the following parameters in the path:\n- ``ip_address``: (Mandatory) The public IPv4 or IPv6 addresses to be queried.\n\nThe endpoint accepts the following parameters in the query string:\n- ``dataset``: (Optional) Name of the dataset to filter the query. If not given, then all datasets are queried. If given, then only the changes logged in the given dataset are returned. The list of datasets is obtained from the ``/v1/dataset/ip`` endpoint.\n- ``logged_after``: (Optional) The UNIX timestamp in milliseconds of the earliest date to be included in the query. If not given, then the earliest date is the date of the first change logged in the dataset.\n\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``logs``: The list of log changes. Each element of the list is a JSON object of a specific log change with the structure described in the endpoint ``/v1/log/ip/id/logchange_id``.\n### Errors\nThe endpoint will return the following errors:\n- a `400 Bad Request` error if the IP address is not public.\n- a `400 Bad Request` error if the timestamp is in the future.\n- a `400 Bad Request` error if the dataset is not a string that can have numbers, upper and lower case letters, and underscores.\n- a `404 Not Found` error if the dataset was not found.\n- a `422 Unprocessable Entity` error if the IP address is malformed.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'logchanges_ip_v1_log_ip__ip_address__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IPLogCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the changes logged in the different datasets of an IP address.',
      tags: ['Data logging'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip_address: Schema.String.annotate({
            description: 'The IPv4 or IPv6 address to asses the risk',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)).annotate({
              description: 'The name of the dataset to restrict the query',
            }),
          ),
          logged_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after this value.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin',
    describeRoute({
      description:
        '### What\nObtain the attributes of the origin of the user passed as argument in the selected region. The purpose of this function is to display the information of configuration of the origin and also access to the live data of the origin.\n\nThe origin is a combination of protocol and domain (Ex: https://example.com) and the origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nIn the querystring of the request, add the origin of the user to the `query` parameter with the following format:1. Protocol: Can be ``http`` or ``https``.\n2. Domain: The domain of the origin.\n\nThen, the origin must be urlencoded. Example:\n```\nhttps://example.com\n```\n\n```\nhttps%3A%2F%2Fexample.com\n```\n\nThe querystring must be like this:\n```\n?query=https%3A%2F%2Fexample.com\n```\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to the request to obtain the full details of an origin.\n- ``origin``: the protocol and the domain where the origin token is valid.\n- ``status``: the status of the origin token. The only allowed values are ``ENABLED`` and ``DISABLED``.\n- ``token``: the URI to the request to obtain the token of the origin.\n- ``data``: a JSON object containing all the parameters of the origin as key-value pairs.\n- ``logs``: the URI to the request to obtain the log activity in the origin.\n- ``addresses``: the URI to the request to obtain the list of IP addresses active in the origin.\n- ``cookies``: the URI to the request to obtain the list of cookies active in the origin.\n- ``created_at``: the date and time when the origin token was created in UNIX timestamp in milliseconds.\n- ``updated_at``: the date and time when the origin token was last updated in UNIX timestamp in milliseconds.\n\n### Errors\n- a `404 Not Found` error if the origin token is not found.\n- a `400 Bad Request` error if the origin does not have the correct format.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_information_v1_origin_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OriginOutputSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of an origin of the user in the region.',
      tags: ['Origin management in this region'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/origin',
    describeRoute({
      description:
        "### What\nModify the configuration metadata of the origin of the user in the selected region.\n\nThe origin is a combination of protocol and domain (Ex: https://example.com) and the origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nIn the body of the request, add the `origin` of the user and the `config` parameter with the following format for the `origin`:1. Protocol: Can be ``http`` or ``https``.\n2. Domain: The domain of the origin.\n\nThe `config` parameter is a JSON object containing the configuration of the origin. It only accepts the existing parameters obtained from the `GET` request of the origin. If the parameter is not present in the `config` object, it will fail to store it. It's not necessary to send all the parameters, only the ones that need to be updated.\n\n### Result\nThe result is the JSON object with all the new values of the origin configuration.\n\n### Errors\n- a `404 Not Found` error if the origin token is not found.\n- a `400 Bad Request` error if the origin does not have the correct format.\n- a `400 Bad Request` error if the `config` parameter is not a JSON object or unknown parameters are sent.\n\nIt will return the API Global errors described in the API description.",
      operationId: 'update_configuration_origin_v1_origin_put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Update the configuration of an origin of the user in the region.',
      tags: ['Origin management in this region'],
    }),
    validator('json', Schema.toStandardSchemaV1(BodyUpdateConfigurationOriginV1OriginPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/addresses',
    describeRoute({
      description:
        '### What\n\nObtain the status that trigger the change in the status of the origin of a specific IP address. The status will also describe the current state of the status and the information that triggered the change.\n\nThe origin is a combination of protocol and domain (Ex: https://example.com) and the origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nIn the querystring of the request, add the origin of the user to the `query` parameter with the following format:1. Protocol: Can be ``http`` or ``https``.\n2. Domain: The domain of the origin.\n\nThen, the origin must be urlencoded. Example:\n```\nhttps://example.com\n```\n\n```\nhttps%3A%2F%2Fexample.com\n```\n\nThe querystring must be like this:\n```\n?query=https%3A%2F%2Fexample.com\n```\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to the request to obtain the full details of the status of an origin.\n- ``addresses``: a list of JSON objects with the following fields:\n    - ``address``: the IP address of the origin.\n    - ``status``: the status of IP address for the given origin.\n    - ``log_id``: the ID of the log that triggered the change in the status of the origin.\n    - ``expiry``: the date and time when the origin status will expire in UNIX timestamp in milliseconds.\n    - ``created_at``: the date and time when the origin status was created in UNIX timestamp in milliseconds.\n    - ``updated_at``: the date and time when the origin status was last updated in UNIX timestamp in milliseconds.\n\n### Errors\n- a `404 Not Found` error if the origin is not found.\n- a `400 Bad Request` error if the origin does not have the correct format.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_address_status_information_v1_origin_addresses_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OriginAddressStatusCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the address status of the origin of the user in the region.',
      tags: ['Origin management in this region'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/all',
    describeRoute({
      description:
        '### What\nObtain the attributes of all the origins of the user in the selected region. The purpose of this function is to display the information of configuration of the origins and also access to the live data of the origins.\n\nThe origin is a combination of protocol and domain (Ex: https://example.com) and the origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nNo parameters are required.\n\n### Result\nThe result is a list of JSON objects with the following fields:\n- ``self``: the URI to the request to obtain all the origins of the user.\n- ``origins``: A list of JSON objects with the following fields:\n    - ``self``: the URI to the request to obtain the full details of an origin.\n    - ``origin``: the protocol and the domain where the origin token is valid.\n    - ``status``: the status of the origin token. The only allowed values are ``ENABLED`` and ``DISABLED``.\n    - ``token``: the URI to the request to obtain the token of the origin.\n    - ``data``: a JSON object containing all the parameters of the origin as key-value pairs.\n    - ``logs``: the URI to the request to obtain the log activity in the origin.\n    - ``addresses``: the URI to the request to obtain the list of IP addresses active in the origin.\n    - ``cookies``: the URI to the request to obtain the list of cookies active in the origin.\n    - ``created_at``: the date and time when the origin token was created in UNIX timestamp in milliseconds.\n    - ``updated_at``: the date and time when the origin token was last updated in UNIX timestamp in milliseconds.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId: 'query_all_origin_information_v1_origin_all_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OriginCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of the origins of the user in the region.',
      tags: ['Origin management in this region'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/client/analysis',
    describeRoute({
      description:
        '### What\nObtain the type of clients of trhe traffic in the specified time range and interval. Thequery will return the number of requests and the different type of CLIENTs and CRAWLERs.\n\nThe origin is a combination of protocol and domain (Ex: https://example.com) and the origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nIn the querystring of the request, add the origin of the user to the `query` parameter with the following format:1. Protocol: Can be ``http`` or ``https``.\n2. Domain: The domain of the origin.\n\nThen, the origin must be urlencoded. Example:\n```\nhttps://example.com\n```\n\n```\nhttps%3A%2F%2Fexample.com\n```\n\nThe querystring must be like this:\n```\n?query=https%3A%2F%2Fexample.com\n```\n\nTo restrict the query to a specific time range, add the following parameters to the querystring:\n- ``from_timestamp``: the start date and time of the analysis in UNIX timestamp in milliseconds.\n- ``to_timestamp``: (Optional) the end date and time of the analysis in UNIX timestamp in milliseconds.\n- ``interval``: (Optional) the interval of the analysis in minutes. The default value is 60 minutes (HOURLY). Possible values are: ``HOURLY``.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to the request to obtain the traffic client analysis for the origin.\n- ``from_timestamp``: the start date and time of the analysis in UNIX timestamp in milliseconds.\n- ``to_timestamp``: the end date and time of the analysis in UNIX timestamp in milliseconds.\n- ``interval``: the interval of the analysis. Possible values are: ``HOURLY``.\n- ``data``: a JSON list with the following elements each one with the following fields:\n    - ``timestamp``: the date and time of the analysis in UNIX timestamp in milliseconds.\n    - ``total``: the total number of requests.\n    - ``client_*``: the number of requests from a specific client. The possible clients are: ``browser``, ``crawler``, ``email``, ``library``, ``mobile_browser``, ``multimedia_player``, ``offline_browser``, ``unrecognized``, ``ua_anonymizer``, ``validator``, ``wap_browser``.\n    - ``crawler_*``: the number of requests from a specific crawler. The possible crawlers are:``feed_fetcher``, ``link_checker``, ``marketing``, ``screenshot_creator``, ``search_engine_bot``,``site_monitor``, ``speed_tester``, ``tool``, ``uncategorized``, ``unrecognized``, ``virus_scanner``,``vulnerability_scanner``, ``web_scraper``.\n\n### Errors\n- a `404 Not Found` error if the origin token is not found.\n- a `400 Bad Request` error if the origin does not have the correct format.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_traffic_client_v1_origin_client_analysis_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OriginClientAnalysisCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the type of clients of the trafffic of the origin.',
      tags: ['Origin management in this region'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          interval: Schema.Literal('HOURLY').annotate({
            description: 'The data inteval to aggregate the result dataset',
          }),
          from_timestamp: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
            }),
          to_timestamp: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/cookies',
    describeRoute({
      description:
        '### What\n\nObtain the status that trigger the change in the status of the origin of the cookie ID used to track the users. The status will also describe the current state of the status and the information that triggered the change.\n\nThe origin is a combination of protocol and domain (Ex: https://example.com) and the origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nIn the querystring of the request, add the origin of the user to the `query` parameter with the following format:1. Protocol: Can be ``http`` or ``https``.\n2. Domain: The domain of the origin.\n\nThen, the origin must be urlencoded. Example:\n```\nhttps://example.com\n```\n\n```\nhttps%3A%2F%2Fexample.com\n```\n\nThe querystring must be like this:\n```\n?query=https%3A%2F%2Fexample.com\n```\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to the request to obtain the full details of the status of an origin.\n- ``addresses``: a list of JSON objects with the following fields:\n    - ``cookie_id``: the ID of the tracking cookie for the origin.\n    - ``status``: the status of tracking cookie ID for the given origin.\n    - ``log_id``: the ID of the log that triggered the change in the status of the origin.\n    - ``expiry``: the date and time when the origin status will expire in UNIX timestamp in milliseconds.\n    - ``created_at``: the date and time when the origin status was created in UNIX timestamp in milliseconds.\n    - ``updated_at``: the date and time when the origin status was last updated in UNIX timestamp in milliseconds.\n\n### Errors\n- a `404 Not Found` error if the origin is not found.\n- a `400 Bad Request` error if the origin does not have the correct format.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_cookie_id_status_information_v1_origin_cookies_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OriginCookieIdStatusCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the tracking cookie ID status of the origin of the user in the region.',
      tags: ['Origin management in this region'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/scripts',
    describeRoute({
      description:
        '### What\nObtain the code snippets of the origin of the user passed as argument in the selected region. The purpose of this function is to help the user to integrate the javascript library in their website with a preconfigured script that contains the origin token.\n\n### Parameters\nIn the querystring of the request, add the origin of the user to the `query` parameter with the following format:1. Protocol: Can be ``http`` or ``https``.\n2. Domain: The domain of the origin.\n\nThen, the origin must be urlencoded. Example:\n```\nhttps://example.com\n```\n\n```\nhttps%3A%2F%2Fexample.com\n```\n\nThe querystring must be like this:\n```\n?query=https%3A%2F%2Fexample.com\n```\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to the request to obtain the full details of an origin.\n- ``detection``: code snippet to integrate into the website described in the origin to detect malicious activity.\n\n### Errors\n- a `404 Not Found` error if the origin token is not found.\n- a `400 Bad Request` error if the origin does not have the correct format.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_scripts_v1_origin_scripts_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OriginScriptsOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the code snippets of an origin of the user in the region.',
      tags: ['Origin management in this region'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin/status',
    describeRoute({
      description:
        '### What\n\nObtain the current status of the origin for a given IP address and/or cookie ID. The values can be correlated, but they are not required to be. The status will also describe the following information:\n- `PASS`: The traffic should not be intercepted, but should be analyzed and a positive detection should trigger a change in the status.\n- `BLOCK`: The traffic must be intercepted and redirected to a blocking page. Only a timeout of the IP address or Cookie ID, a solved challenge or a manual status change can change the status.\n- `CHALLENGE`: The traffic must be intercepted and redirected to a page where the user must solve a challenge. If the challenge is succesfully solved the status will change to `PASS`. If the user fails to change the challenge a specific amount of times, the status can change to `BLOCK`.\n- `BYPASS`: The traffic should not be tapped even if it is suspected to be malicious, as long as the timeout has not expired. When the timeout is reached, it should revert to a previous state instead of going to `PASS`.\n- `IGNORE`: Whatever happens to the traffic of the user, it should not be tapped. Once the time expires, it should return to the state PASS.\n\nThe origin is a combination of protocol and domain (Ex: https://example.com) and the origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nIn the querystring of the request, add the origin of the user to the `query` parameter with the following format:1. Protocol: Can be ``http`` or ``https``.\n2. Domain: The domain of the origin.\n\nThen, the origin must be urlencoded. Example:\n```\nhttps://example.com\n```\n\n```\nhttps%3A%2F%2Fexample.com\n```\n\nThe querystring must be like this:\n```\n?query=https%3A%2F%2Fexample.com\n```\n\nThe body should have at least one of the following fields:\n- `address`: The IP address of the user to query.\n- `cookie_id`: The ID of the tracking cookie of the user to query.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to the request to obtain the full details of the `cookie_id` and `address` status of an origin.\n- ``cookie_id``: a JSON object with the following fields:\n    - ``cookie_id``: the ID of the tracking cookie for the origin.\n    - ``status``: the URI to the status detail of the cookie ID.\n    - ``log_id``: (Optional) the ID of the log that triggered the change in the status of the origin.\n    - ``expiry``: (Optional) the date and time when the origin status will expire in UNIX timestamp in milliseconds.\n    - ``created_at``: (Optional) the date and time when the origin status was created in UNIX timestamp in milliseconds.\n    - ``updated_at``: (Optional) the date and time when the origin status was last updated in UNIX timestamp in milliseconds.\n- ``address``: a JSON object with the following fields:\n    - ``address``: the address for the origin.\n    - ``status``: the URI to the status detail of the cookie ID.\n    - ``log_id``: (Optional) the ID of the log that triggered the change in the status of the origin.\n    - ``expiry``: (Optional) the date and time when the origin status will expire in UNIX timestamp in milliseconds.\n    - ``created_at``: (Optional) the date and time when the origin status was created in UNIX timestamp in milliseconds.\n    - ``updated_at``: (Optional) the date and time when the origin status was last updated in UNIX timestamp in milliseconds.\n\n### Errors\n- a `404 Not Found` error if the origin is not found.\n- a `400 Bad Request` error if the origin does not have the correct format.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_status_v1_origin_status_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OriginStatusOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary:
        'Get the current cookie ID and IP address status of the origin of user in the region.',
      tags: ['Origin management in this region'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BodyQueryOriginStatusV1OriginStatusPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/status/detail/:status_id',
    describeRoute({
      description:
        '### What\nObtain the description of a status available in the platform.\n\n### Parameters\nA `status_id` parameter in the path of the request:\n- `PASS`\n- `BLOCK`\n- `CHALLENGE`\n- `BYPASS`\n- `IGNORE`\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to the status detail.\n- ``description``: a human readable description of the status.\n- ``cardinality``: The number describing the cardinality of the status.\n\n### Errors\n- a `400 Bad Request` error if the origin status is not any of the available ones.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_status_detail_v1_origin_status_detail__status_id__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OriginStatusDetailsOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get detail of a status available in the platform.',
      tags: ['Origin management in this region'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_id: Schema.Literals(['pass', 'block', 'challenge', 'bypass', 'ignore']).annotate({
            description: 'The status id to query the details',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/status/details',
    describeRoute({
      description:
        '### What\nObtain the full list and description of the different status available in the platform.\n\n### Parameters\nNo parameters needed.\n\n### Result\nThe result is a JSON list with the following fields:\n- ``self``: the URI to the request to obtain the list.\n- ``list``: a JSON list with the following elements each one with the following fields:\n    - ``self``: the URI to the status detail.\n    - ``description``: a human readable description of the status.\n    - ``cardinality``: The number describing the cardinality of the status.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_status_details_v1_origin_status_details_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OriginStatusDetailsCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the list of different status available in the platform.',
      tags: ['Origin management in this region'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin/traffic/analysis',
    describeRoute({
      description:
        '### What\nObtain the traffic analysis of the origin in the specified time range and interval. Theanalysis will return the number of requests and the anomalies detected like:\n\n- number of requests\n- overall score\n- malicious synthetic traffic (bad bot traffic)\n- IP in a denylist\n- IP in a datacenter\n- user uses a headless webdriver\n- Autonomous System (ASN) of the IP is risky\n- The location of the IP address and the ASN is different\n\nThe origin is a combination of protocol and domain (Ex: https://example.com) and the origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nIn the querystring of the request, add the origin of the user to the `query` parameter with the following format:1. Protocol: Can be ``http`` or ``https``.\n2. Domain: The domain of the origin.\n\nThen, the origin must be urlencoded. Example:\n```\nhttps://example.com\n```\n\n```\nhttps%3A%2F%2Fexample.com\n```\n\nThe querystring must be like this:\n```\n?query=https%3A%2F%2Fexample.com\n```\n\nTo restrict the analysis to a specific time range, add the following parameters to the querystring:\n- ``from_timestamp``: the start date and time of the analysis in UNIX timestamp in milliseconds.\n- ``to_timestamp``: (Optional) the end date and time of the analysis in UNIX timestamp in milliseconds.\n- ``interval``: (Optional) the interval of the analysis in minutes. The default value is 60 minutes (HOURLY). Possible values are: ``HOURLY``.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to the request to obtain the traffic analysis for the origin.\n- ``from_timestamp``: the start date and time of the analysis in UNIX timestamp in milliseconds.\n- ``to_timestamp``: the end date and time of the analysis in UNIX timestamp in milliseconds.\n- ``interval``: the interval of the analysis. Possible values are: ``HOURLY``.\n- ``data``: a JSON list with the following elements each one with the following fields:\n    - ``timestamp``: the date and time of the analysis in UNIX timestamp in milliseconds.\n    - ``total``: the total number of requests.\n    - ``score_high``: the number of requests with a high score (bad traffic).\n    - ``bots``: the number of requests from bad bots.\n    - ``denylists``: the number of requests from IPs in a denylist.\n    - ``datacenters``: the number of requests from IPs in a datacenter.\n    - ``webdrivers``: the number of requests from IPs using a headless webdriver.\n    - ``asn_risky``: the number of requests from IPs with a risky ASN.\n    - ``network_country_mismatches``: the number of requests from IPs with a different location than the ASN.\n\n### Errors\n- a `404 Not Found` error if the origin token is not found.\n- a `400 Bad Request` error if the origin does not have the correct format.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_traffic_analysis_v1_origin_traffic_analysis_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OriginTrafficAnalysisCollectionOutputSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the traffic analysis of the origin.',
      tags: ['Origin management in this region'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The origin site to query' }),
          interval: Schema.Literal('HOURLY').annotate({
            description: 'The data inteval to aggregate the result dataset',
          }),
          from_timestamp: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged after or equal to this value.',
            }),
          to_timestamp: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'A UNIX timestamp in milliseconds to restrict the results of the query to entries logged before this value.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin_token',
    describeRoute({
      description:
        '### What\nObtain the attributes of the given origin token of the user in the selected region. The purpose of this function is to show what protocol and domain is linked to the token.\n\nThe origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nThe Origin Token is required in the body of the request in the parameter `origin_token_id`.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to individual origin token information.\n- ``region_id``: the name of the region where the origin token is valid.\n- ``origin``: the protocol and the domain where the origin token is valid.\n- ``status``: the status of the origin token. The only allowed values are ``ENABLED`` and ``DISABLED``.\n- ``created_at``: the date and time when the origin token was created in UNIX timestamp in milliseconds.\n- ``updated_at``: the date and time when the origin token was last updated in UNIX timestamp in milliseconds.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId: 'query_origin_token_info_v1_origin_token_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OriginTokenOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of an origin token of the user in the region.',
      tags: ['Origin Token management in this region'],
    }),
    validator('json', Schema.toStandardSchemaV1(BodyQueryOriginTokenInfoV1OriginTokenPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/origin_token',
    describeRoute({
      description:
        '### What\nDeletes the origin token passed as argument of the user in the selected region. Once the token is deleted, it will no longer be valid and the protocol and domain of the origin will no longer be under protection.\n\nTo delete an origin token, the user must be the owner and the token must be ``DISABLED`` first.\n\n### Parameters\nThe Origin Token is required in the body of the request in the parameter `origin_token_id`.\n\n### Result\nIf successful, the result will be an empty response with a status code of `204 No Content`.\n\n### Errors\nIt will return the API Global errors described in the API description.\n\nIt will also return the following errors:\n- a `404 Not Found` error if the origin token is not found.\n- a `409 Conflict` error if the origin token is not disabled.',
      operationId: 'delete_token_v1_origin_token_delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Delete an origin token of the user in the region.',
      tags: ['Origin Token management in this region'],
    }),
    validator('json', Schema.toStandardSchemaV1(BodyDeleteTokenV1OriginTokenDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/origin_token/all',
    describeRoute({
      description:
        '### What\nObtain the attributes of all the origin tokens of the user in the selected region. The purpose of this function is to show what protocol and domain is linked to all the tokens.\n\nThe origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nNo parameters are required.\n\n### Result\nThe result is a list of JSON objects with the following fields:\n- ``self``: the URI to individual origin token information.\n- ``region_id``: the name of the region where the origin token is valid.\n- ``origin``: the protocol and the domain where the origin token is valid.\n- ``status``: the status of the origin token. The only allowed values are ``ENABLED`` and ``DISABLED``.\n- ``created_at``: the date and time when the origin token was created in UNIX timestamp in milliseconds.\n- ``updated_at``: the date and time when the origin token was last updated in UNIX timestamp in milliseconds.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId: 'query_all_origin_tokens_in_the_region_v1_origin_token_all_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OriginTokenCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of the origin tokens of the user in the region.',
      tags: ['Origin Token management in this region'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/origin_token/disable',
    describeRoute({
      description:
        '### What\nDisable an enabled origin token passed as argument of the user in the selected region. When a token is enabled, it will participate in the protection of the origin protocol and domain. If the token is disabled, it will not participate in the protection of the origin protocol and domain.\n\nTo disable an origin token, the user must be the owner. If the token is already disabled, the function will not perform any action. If the token is enabled, it will be disabled.\n\n### Parameters\nThe Origin Token is required in the body of the request in the parameter `origin_token_id`.\n\n### Result\nIf successful, the result will be an empty response with a status code of `204 No Content`.\n\n### Errors\nIt will return the API Global errors described in the API description.\n\nIt will also return the following errors:\n- a `404 Not Found` error if the origin token is not found.',
      operationId: 'disable_origin_token_v1_origin_token_disable_put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Disable a enabled origin token of the user in the region.',
      tags: ['Origin Token management in this region'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(BodyDisableOriginTokenV1OriginTokenDisablePutSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/origin_token/enable',
    describeRoute({
      description:
        '### What\nEnable a disabled origin token passed as argument of the user in the selected region. When a token is enabled, it will participate in the protection of the origin protocol and domain. If the token is disabled, it will not participate in the protection of the origin protocol and domain.\n\nTo enable an origin token, the user must be the owner. If the token is already enabled, the function will not perform any action. If the token is disabled, it will be enabled.\n\n### Parameters\nThe Origin Token is required in the body of the request in the parameter `origin_token_id`.\n\n### Result\nIf successful, the result will be an empty response with a status code of `204 No Content`.\n\n### Errors\nIt will return the API Global errors described in the API description.\n\nIt will also return the following errors:\n- a `404 Not Found` error if the origin token is not found.',
      operationId: 'enable_origin_token_v1_origin_token_enable_put',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Enable a disabled origin token of the user in the region.',
      tags: ['Origin Token management in this region'],
    }),
    validator('json', Schema.toStandardSchemaV1(BodyEnableOriginTokenV1OriginTokenEnablePutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/origin_token/new',
    describeRoute({
      description:
        '### What\nCreates a new origin token for the user passing as argument the origin. The origin parameter is the protocol and the domain where the origin token is valid.\n\nThe origin token is a special key used in conjunction with javascript library used for abuse detection. This key is owned by the user and is used to identify the origin of the request.\n Hence, the protocol and domain of the origin must be the one where the javascript is loaded.\n\n### Parameters\nThe origin with the protocol and domain is required in the body of the request in the parameter ``origin``. The allowed protocols are ``https://``, and ``http://``.\n\n### Result\nThe result is a JSON object with the new origin token and the following fields:\n- ``self``: the URI to individual origin token information.\n- ``region_id``: the name of the region where the origin token is valid.\n- ``origin``: the protocol and the domain where the origin token is valid.\n- ``status``: the status of the origin token. The only allowed values are ``ENABLED`` and ``DISABLED``.\n- ``created_at``: the date and time when the origin token was created in UNIX timestamp in milliseconds.\n- ``updated_at``: the date and time when the origin token was last updated in UNIX timestamp in milliseconds.\n\n### Errors\nIt will return the API Global errors described in the API description.\n\nIt will also return the following errors:\n- a `400 Bad Request` error if the origin does not have the correct format.\n- a `409 Conflict` error if the origin token already exists.',
      operationId: 'create_a_new_origin_token_v1_origin_token_new_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OriginTokenOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Create an origin token of the user in the region.',
      tags: ['Origin Token management in this region'],
    }),
    validator('json', Schema.toStandardSchemaV1(OriginTokenInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source/ip',
    describeRoute({
      description:
        '### What\nObtain the full meta information of all the source lists available for the subscription level of the user. A source list is a collection of resources combined together with other sources to create a dataset.\n\n A source list has some unique properties. The most relevant ones are the score and risk. The score is a number **between 0 and 99** describing the probability of the IP address being a malicious one, being **0** means that the IP address is not malicious and is not a threat. Being **99** means that the service behind the IP address is probably malicious an certainly a threat.\n\n Each source list groups several collections of resource by the lapse of time or time range that they are related to according to their age. Each group by time range has a score and a risk.\n\n### Parameters\nThe endpoint does not accept any parameter. The subscription level is obtained from the token provided in the header.\n\n### Result\nThe result is a JSON object with a self reference and a list of JSON objects with the following fields:\n- ``self``: the URI to individual source list information.\n- ``dataset``: the URI to the dataset that aggregates the resources of this list.\n- ``name``: the unique name of the source list. Must be uppercase letters, numbers and underscores.\n- ``description``: a human readable long description of the source list.\n- ``source``: Origin of the list.\n- ``url``: The URL where the source list was found.\n- ``refresh``: The refresh period of the source list.\n- ``minimum_score``: The minimum score found in the different source list time ranges. Is in the range 0-99.\n- ``maximum_score``: The maximum score found in the different source list time ranges. Is in the range 0-99.\n- ``minimum_risk``: The minimum human readable risk score found in the different source list time ranges. Can be UNKNOWN, LOW, MEDIUM or HIGH.\n- ``maximum_risk``: The maximum human readable risk score found in the different source list time ranges. Can be UNKNOWN, LOW, MEDIUM or HIGH.\n- ``time_range``: the list of URIs pointing to the different source list time ranges information.\n- ``updated_at``: The UNIX timestamp in milliseconds of last update of the source list.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId: 'get_all_sources_v1_source_ip_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceCollectionOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the full information of all the source lists for the subscription level given.',
      tags: ['Data sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source/ip/:source',
    describeRoute({
      description:
        '### What\nObtain the full meta information of the source list given as argument. A source list is a collection of resources combined together with other sources to create a dataset. A source list has some unique properties. The most relevant ones are the score and risk. The score is a number **between 0 and 99** describing the probability of the IP address being a malicious one, being **0** means that the IP address is not malicious and is not a threat. Being **99** means that the service behind the IP address is probably malicious an certainly a threat.\n\n Each source list groups several collections of resource by the lapse of time or time range that they are related to according to their age. Each group by time range has a score and a risk.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``source``: (Mandatory) The code name that identifies uniquely the source list in the platform. It must be composed of uppercase letters, numbers and underscores.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to individual source list information.\n- ``dataset``: the URI to the dataset that aggregates the resources of this list.\n- ``name``: the unique name of the source list. Must be uppercase letters, numbers and underscores.\n- ``description``: a human readable long description of the source list.\n- ``source``: Origin of the list.\n- ``url``: The URL where the source list was found.\n- ``refresh``: The refresh period of the source list.\n- ``minimum_score``: The minimum score found in the different source list time ranges. Is in the range 0-99.\n- ``maximum_score``: The maximum score found in the different source list time ranges. Is in the range 0-99.\n- ``minimum_risk``: The minimum human readable risk score found in the different source list time ranges. Can be UNKNOWN, LOW, MEDIUM or HIGH.\n- ``maximum_risk``: The maximum human readable risk score found in the different source list time ranges. Can be UNKNOWN, LOW, MEDIUM or HIGH.\n- ``time_range``: the list of URIs pointing to the different source list time ranges information.\n- ``updated_at``: The UNIX timestamp in milliseconds of last update of the source list.\n\n### Errors\n- a `404 Not Found` error if the source list code name was not found.\n- a `422 Unprocessable Entity` error if source list code name does not follow the naming convention.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_source_info_v1_source_ip__source__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V1ModelsSourceSourceOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the full information of the source list given as argument.',
      tags: ['Data sources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source/ip/:source/range/:time_range',
    describeRoute({
      description:
        '### What\nObtain the meta information of the source list and the time range given as arguments. A source list is a collection of resources combined together with other sources to create a dataset. A source list has some unique properties. The most relevant ones are the score and risk. The score is a number **between 0 and 99** describing the probability of the IP address being a malicious one, being **0** means that the IP address is not malicious and is not a threat. Being **99** means that the service behind the IP address is probably malicious an certainly a threat.\n\n The time ranges or lapse of time of each source are how the resources are stored according to their age. Each group by time range has a score and a risk.\n\n### Parameters\nThe endpoint accepts the following two parameters in the path:\n- ``source``: (Mandatory) The code name that identifies uniquely the source list in the platform. It must be composed of uppercase letters, numbers and underscores.\n- ``time_range``: (Mandatory) The code name that identifies uniquely the time ranges. Must be: 1H, 6H, 12H, 1D, 7D, 30D, 90D, 180D y 365D.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to individual source list and time range information.\n- ``source``: the URI to individual source list information.\n- ``items``: Number of elements in the source list in the time range given.\n- ``lapse``: The lapse of time or time range of the specific source list. Can be 1H, 6H, 12H, 1D, 7D, 30D, 90D, 180D or 365D.\n- ``score``: The score found in the source list time range. Is in the range 0-99.\n- ``risk``: The human readable risk score found in the source list time range. Can be UNKNOWN, LOW, MEDIUM or HIGH.\n- ``updated_at``: The UNIX timestamp in milliseconds of last update of the source list.\n\n### Errors\n- a `404 Not Found` error if the source list code name was not found.\n- a `404 Not Found` error if the time range was not found.\n- a `422 Unprocessable Entity` error if source list code name or time ranges does not follow the naming convention.\n\nIt will return the API Global errors described in the API description.',
      operationId: 'get_source_and_timerange_info_v1_source_ip__source__range__time_range__get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SourceTimeRangeOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of the source list given for a specific time range.',
      tags: ['Data sources'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.check(Schema.isPattern(/^([A-Z0-9\_]+)$/)),
          time_range: Schema.Literals([
            '1H',
            '6H',
            '12H',
            '1D',
            '7D',
            '30D',
            '90D',
            '180D',
            '365D',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/token',
    describeRoute({
      description:
        "### What\nObtain the list of all the token attributes of the current user in the selected region. The purpose of this function is to show the current values of the user's quota.\n\n### Parameters\nNo parameters are required. The token is obtained automatically from the `Bearer` in the header.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to individual token information.\n- ``region_id``: the name of the region where the token is valid.\n- ``last_month_bucket_init_value``: the initial value of the monthly bucket.\n- ``last_month_bucket_value``: the current value of consumed quota in the monthly bucket.\n- ``last_month_bucket_refresh``: Unix timestamp in milliseconds of the next monthly bucket reset.\n- ``last_minute_bucket_init_value``: the initial value of the per minute bucket.\n- ``last_minute_bucket_value``: the current value of consumed quota in the per minute bucket.\n- ``last_minute_bucket_refresh``: Unix timestamp in milliseconds of the next per minute bucket reset.\n- ``last_minute_bucket_refill_ratio``: the number of tokens to add every second to the per minute bucket.\n- ``status``: the status of the token. The only allowed value is ``ENABLED``.\n- ``created_at``: the date and time when the token was created in UNIX timestamp in milliseconds.\n- ``updated_at``: the date and time when the token was last updated in UNIX timestamp in milliseconds.\n\n### Errors\nIt will return the API Global errors described in the API description.",
      operationId: 'query_token_info_v1_token_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenOutputSchema)) },
          },
          description: 'Successful Response',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: "Get the information of the user's token in the region.",
      tags: ['Authentication Token management in this region'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/token/activity',
    describeRoute({
      description:
        '### What\nObtain the list of all the activity events of the current user in the selected region. The purpose of this function is to show what actions performed a user with the specific token.\n\n### Parameters\nThe following pagination parameters are required as query string parameters:\n- ``page``: (Optional) the page number to retrieve. The first page is 1. Default is 1.\n- ``page_size``: (Optional) the number of items per page. Default is 20.\n\nThe token is obtained automatically from the `Bearer` in the header.\n\n### Result\nThe result is a JSON object with the following fields:\n- ``self``: the URI to all activities of the token.\n- ``activities``: a list of activities performed by the user with the token.\n    - ``self``: the URI to individual activity information.\n    - ``event``: ID of the reference of the event type.\n    - ``description``: Human readable description of the event.\n    - ``data``: the payload of the event. It can be empty.\n    - ``source``: A JSON object with the following fields:\n        - ``address``: the IP address of the client.\n        - ``ua_string``: the user agent string of the client.\n        - ``status_code``: the HTTP status code of the response.\n        - ``uri``: the URI of the request.\n        - ``body``: the body of the request.\n        - ``method``: the HTTP method of the request.\n    - ``created_at``: the date and time when the token was created in UNIX timestamp in milliseconds.\n\n### Errors\nIt will return the API Global errors described in the API description.',
      operationId: 'query_token_activity_v1_token_activity_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActivityCollectionOutputSchema)),
            },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the activity information of the token in the region.',
      tags: ['Authentication Token management in this region'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ description: 'The page to be returned' }),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'The number of items per page' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ua',
    describeRoute({
      description:
        '### What\nGet the information found in the list of User Agents passed as argument. This information includes:\n- Type\n- Render Engine\n- Version\n- Vendor\n- Operating System\n- Device\n- How common is the agent worldwide\n\n### Parameters\nA list of User Agents are required in the body of the request.\n\n### Result\nThe result contains a list of the result for each User Agent, with the following data set:\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``string``:  The full user agent string passed as argument.\n- ``classification``: The classification of the user agent. It can be one of the following: ``CRAWLER``, ``CLIENT``, ``UNKNOWN``.\n- ``type``: An URI to the type of user agent used to identify the client (browser, bot, crawler, etc.).\n- ``agent``: Name of the agent and the version, if any.\n- ``engine``: Agent render engine.\n- ``version``: Version of the agent.\n- ``latest``: Latests known version of the agent.\n- ``family``: URI to the family of the agent.\n- ``vendor``: URI to the vendor or company that produces the agent.\n- ``os``: URI to the operating system used by the agent.\n- ``device``: URI to the device used by the agent.\n- ``frequent``: If the agent is frequently used worlwide or not. The values are ``COMMON``, ``RARE``, and ``UNKNOWN``.\n\n\n### Errors\nThe endpoint will return the API Global errors described in the API description.',
      operationId: 'parse_user_agents_v1_ua_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UACollectionOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information found in a set of User Agents.',
      tags: ['User Agent'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(100),
          Schema.isUnique(),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ua/csv',
    describeRoute({
      description:
        "### What\nGet the information found in the list of User Agents uploaded as a CSV file. This information includes:\n- Type\n- Render Engine\n- Version\n- Vendor\n- Operating System\n- Device\n- How common is the agent worldwide\n\n### Parameters\n- A text file with a list of User Agents.\n- A header `Content-Type: multipart/form-data` is required.\n\nExample:\n```\ncurl -X 'POST' \\\n  'https://dublin.api.threatjammer.com/v1/ua/csv' \\\n  -H 'accept: application/json' \\\n  -H 'Authorization: Bearer YOUR_API_KEY' \\\n  -H 'Content-Type: multipart/form-data' \\\n  -F 'csv_file=@YOUR_TEXT_FILE;type=text/csv'\n```\n\n### Result\nThe result contains a list of the result for each User Agent, with the following data set:\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``string``:  The full user agent string passed as argument.\n- ``classification``: The classification of the user agent. It can be one of the following: ``CRAWLER``, ``CLIENT``, ``UNKNOWN``.\n- ``type``: An URI to the type of user agent used to identify the client (browser, bot, crawler, etc.).\n- ``agent``: Name of the agent and the version, if any.\n- ``engine``: Agent render engine.\n- ``version``: Version of the agent.\n- ``latest``: Latests known version of the agent.\n- ``family``: URI to the family of the agent.\n- ``vendor``: URI to the vendor or company that produces the agent.\n- ``os``: URI to the operating system used by the agent.\n- ``device``: URI to the device used by the agent.\n- ``frequent``: If the agent is frequently used worlwide or not. The values are ``COMMON``, ``RARE``, and ``UNKNOWN``.\n\n\n### Errors\nThe endpoint will return the API Global errors described in the API description.",
      operationId: 'parse_user_agents_csv_v1_ua_csv_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UACollectionOutputSchema)),
            },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information found in the set of User Agents uploaded.',
      tags: ['User Agent'],
    }),
    validator('form', Schema.toStandardSchemaV1(BodyParseUserAgentsCsvV1UaCsvPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/device/:code',
    describeRoute({
      description:
        '### What\nObtain the details of a device of a User Agent.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``code``: (Mandatory) The code that identifies uniquely the device origin of a User Agent. The value must be an alphanumeric upper case string.\n\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to the device.\n- ``description``: the human readable description of the device.\n- ``code``: the internal code of the device in the system.\n\n### Errors\n- a `422 Unprocessable Entity` error if the code is not one of the available.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_device_by_code_v1_ua_device__code__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceOutputSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of the device of a user agent.',
      tags: ['User Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/family/:code',
    describeRoute({
      description:
        '### What\nObtain the details of a family of a User Agent.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``code``: (Mandatory) The code that identifies uniquely the family of a User Agent. The value must be an alphanumeric upper case string.\n\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to the family.\n- ``description``: the human readable description of the famly.\n- ``code``: the internal code of the family in the system.\n\n### Errors\n- a `422 Unprocessable Entity` error if the code is not one of the available.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_family_by_code_v1_ua_family__code__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FamilyOutputSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of the family of a user agent.',
      tags: ['User Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/os/:code',
    describeRoute({
      description:
        '### What\nObtain the details of the Operating System of a User Agent.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``code``: (Mandatory) The code that identifies uniquely the Operating System at the origin of a User Agent. The value must be an alphanumeric upper case string.\n\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to the OS.\n- ``description``: the human readable description of the OS.\n- ``code``: the internal code of the OS in the system.\n- ``family``: the family of the OS.\n- ``vendor``: the vendor or manufacturer of the OS.\n\n### Errors\n- a `422 Unprocessable Entity` error if the code is not one of the available.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_os_by_code_v1_ua_os__code__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OSOutputSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of the Operating System of a user agent.',
      tags: ['User Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/type/:code',
    describeRoute({
      description:
        '### What\nObtain the details of a type of a User Agent.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``code``: (Mandatory) The code that identifies uniquely the type of a User Agent. The value must be an alphanumeric upper case string.\n\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to the type.\n- ``description``: the human readable description of the type.\n- ``code``: the internal code of the type in the system.\n- ``type``: the type of the User Agent. Can be ``INTERACTIVE``, ``CRAWLER`` or ``UNKNOWN`` if the type is not known.\n\n### Errors\n- a `422 Unprocessable Entity` error if the code is not one of the available.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_type_by_code_v1_ua_type__code__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TypeOutputSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of the type of a user agent.',
      tags: ['User Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/vendor/:code',
    describeRoute({
      description:
        '### What\nObtain the details of a vendor of a User Agent.\n\n### Parameters\nThe endpoint accepts only the following parameter in the path:\n- ``code``: (Mandatory) The code that identifies uniquely the vendor or manufacurer of a User Agent. The value must be an alphanumeric upper case string.\n\n\n### Result\nThe result is a JSON object with the following structure:\n- ``self``: the URI to the vendor.\n- ``description``: the human readable description of the vendor.\n- ``code``: the internal code of the vendor in the system.\n\n### Errors\n- a `422 Unprocessable Entity` error if the code is not one of the available.\n\nIt will also return the API Global errors described in the API description.',
      operationId: 'query_vendor_by_code_v1_ua_vendor__code__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VendorOutputSchema)) },
          },
          description: 'Successful Response',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information of the vendor of a user agent.',
      tags: ['User Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^[A-Z0-9_]+/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ua/:user_agent_urlencoded',
    describeRoute({
      description:
        '### What\nGet the information found in the User Agent passed as argument. This information includes:\n- Type\n- Render Engine\n- Version\n- Vendor\n- Operating System\n- Device\n- How common is the agent worldwide\n\n\n### Parameters\nThe only argument accepted in the query string is an URL encoded User Agent string.\n\n### Result\nThe result contains the following set of data:\n\nThe result is a JSON object with the following structure:\n- ``self``: the URI of the API call\n- ``string``:  The full user agent string passed as argument.\n- ``classification``: The classification of the user agent. It can be one of the following: ``CRAWLER``, ``CLIENT``, ``UNKNOWN``.\n- ``type``: An URI to the type of user agent used to identify the client (browser, bot, crawler, etc.).\n- ``agent``: Name of the agent and the version, if any.\n- ``engine``: Agent render engine.\n- ``version``: Version of the agent.\n- ``latest``: Latests known version of the agent.\n- ``family``: URI to the family of the agent.\n- ``vendor``: URI to the vendor or company that produces the agent.\n- ``os``: URI to the operating system used by the agent.\n- ``device``: URI to the device used by the agent.\n- ``frequent``: If the agent is frequently used worlwide or not. The values are ``COMMON``, ``RARE``, and ``UNKNOWN``.\n\n\n### Errors\nThe endpoint will return the API Global errors described in the API description.',
      operationId: 'parse_user_agent_v1_ua__user_agent_urlencoded__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UAOutputSchema)) },
          },
          description: 'The server will return a valid answer in the following cases:',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      security: [{ HTTPBearer: [] }],
      summary: 'Get the information found in an User Agent.',
      tags: ['User Agent'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_agent_urlencoded: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
