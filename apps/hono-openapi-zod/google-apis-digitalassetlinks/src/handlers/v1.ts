import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BulkCheckRequestSchema,
  BulkCheckResponseSchema,
  CheckResponseSchema,
  ListResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/assetlinks:bulkCheck',
    describeRoute({
      description:
        'Send a bundle of statement checks in a single RPC to minimize latency and service load. Statements need not be all for the same source and/or target. We recommend using this method when you need to check more than one statement in a short period of time.',
      operationId: 'digitalassetlinks.assetlinks.bulkCheck',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BulkCheckResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['assetlinks'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', BulkCheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assetlinks:check',
    describeRoute({
      description:
        "Determines whether the specified (directional) relationship exists between the specified source and target assets. The relation describes the intent of the link between the two assets as claimed by the source asset. An example for such relationships is the delegation of privileges or permissions. This command is most often used by infrastructure systems to check preconditions for an action. For example, a client may want to know if it is OK to send a web URL to a particular mobile app instead. The client can check for the relevant asset link from the website to the mobile app to decide if the operation should be allowed. A note about security: if you specify a secure asset as the source, such as an HTTPS website or an Android app, the API will ensure that any statements used to generate the response have been made in a secure way by the owner of that asset. Conversely, if the source asset is an insecure HTTP website (that is, the URL starts with `http://` instead of `https://`), the API cannot verify its statements securely, and it is not possible to ensure that the website's statements have not been altered by a third party. For more information, see the [Digital Asset Links technical design specification](https://github.com/google/digitalassetlinks/blob/master/well-known/details.md).",
      operationId: 'digitalassetlinks.assetlinks.check',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['assetlinks'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        'source.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'source.androidApp.packageName': z.string().exactOptional(),
        'source.web.site': z.string().exactOptional(),
        'target.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'target.androidApp.packageName': z.string().exactOptional(),
        'target.web.site': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/statements:list',
    describeRoute({
      description:
        'Retrieves a list of all statements from a given source that match the specified target and statement string. The API guarantees that all statements with secure source assets, such as HTTPS websites or Android apps, have been made in a secure way by the owner of those assets, as described in the [Digital Asset Links technical design specification](https://github.com/google/digitalassetlinks/blob/master/well-known/details.md). Specifically, you should consider that for insecure websites (that is, where the URL starts with `http://` instead of `https://`), this guarantee cannot be made. The `List` command is most useful in cases where the API client wants to know all the ways in which two assets are related, or enumerate all the relationships from a particular source asset. Example: a feature that helps users navigate to related items. When a mobile app is running on a device, the feature would make it easy to navigate to the corresponding web site or Google+ profile.',
      operationId: 'digitalassetlinks.statements.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['statements'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        'source.androidApp.certificate.sha256Fingerprint': z.string().exactOptional(),
        'source.androidApp.packageName': z.string().exactOptional(),
        'source.web.site': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
