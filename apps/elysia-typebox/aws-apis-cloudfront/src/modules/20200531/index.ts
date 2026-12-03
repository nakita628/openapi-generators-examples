import { Elysia, t } from 'elysia'
import { _20200531Model } from './model'

export const _20200531 = new Elysia()
  .put(
    '/2020-05-31/distribution/:PrimaryDistributionId/associate-alias#Alias',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.AssociateAlias2020_05_31Params,
      query: _20200531Model.AssociateAlias2020_05_31Query,
      headers: _20200531Model.AssociateAlias2020_05_31Headers,
      response: {
        200: t.Void(),
        480: t.Void(),
        481: t.Void(),
        482: t.Void(),
        483: t.Void(),
        484: t.Void(),
      },
      detail: {
        tags: [],
        description:
          '<p>Associates an alias (also known as a CNAME or an alternate domain name) with a CloudFront distribution.</p> <p>With this operation you can move an alias that\'s already in use on a CloudFront distribution to a different distribution in one step. This prevents the downtime that could occur if you first remove the alias from one distribution and then separately add the alias to another distribution.</p> <p>To use this operation to associate an alias with a distribution, you provide the alias and the ID of the target distribution for the alias. For more information, including how to set up the target distribution, prerequisites that you must complete, and other restrictions, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html#alternate-domain-names-move">Moving an alternate domain name to a different distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        operationId: 'AssociateAlias2020_05_31',
      },
    },
  )
  .post('/2020-05-31/distribution/:PrimaryDistributionId/copy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.CopyDistribution2020_05_31Params,
    headers: _20200531Model.CopyDistribution2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
      498: t.Void(),
      499: t.Void(),
      500: t.Void(),
      501: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
      505: t.Void(),
      506: t.Void(),
      507: t.Void(),
      508: t.Void(),
      509: t.Void(),
      510: t.Void(),
      511: t.Void(),
      512: t.Void(),
      513: t.Void(),
      514: t.Void(),
      515: t.Void(),
      516: t.Void(),
      517: t.Void(),
      518: t.Void(),
      519: t.Void(),
      520: t.Void(),
      521: t.Void(),
      522: t.Void(),
      523: t.Void(),
      524: t.Void(),
      525: t.Void(),
      526: t.Void(),
      527: t.Void(),
      528: t.Void(),
      529: t.Void(),
      530: t.Void(),
      531: t.Void(),
      532: t.Void(),
      533: t.Void(),
      534: t.Void(),
      535: t.Void(),
      536: t.Void(),
      537: t.Void(),
      538: t.Void(),
      539: t.Void(),
      540: t.Void(),
      541: t.Void(),
      542: t.Void(),
      543: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a staging distribution using the configuration of the provided primary distribution. A staging distribution is a copy of an existing distribution (called the primary distribution) that you can use in a continuous deployment workflow.</p> <p>After you create a staging distribution, you can use <code>UpdateDistribution</code> to modify the staging distribution\'s configuration. Then you can use <code>CreateContinuousDeploymentPolicy</code> to incrementally move traffic to the staging distribution.</p> <p>This API operation requires the following IAM permissions:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_GetDistribution.html">GetDistribution</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CreateDistribution.html">CreateDistribution</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CopyDistribution.html">CopyDistribution</a> </p> </li> </ul>',
      operationId: 'CopyDistribution2020_05_31',
    },
  })
  .get('/2020-05-31/cache-policy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListCachePolicies2020_05_31Query,
    headers: _20200531Model.ListCachePolicies2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of cache policies.</p> <p>You can optionally apply a filter to return only the managed policies created by Amazon Web Services, or only the custom policies created in your Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListCachePolicies2020_05_31',
    },
  })
  .post('/2020-05-31/cache-policy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateCachePolicy2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a cache policy.</p> <p>After you create a cache policy, you can attach it to one or more cache behaviors. When it's attached to a cache behavior, the cache policy determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the <i>cache key</i>. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find an object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p> <p>For more information about cache policies, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html\">Controlling the cache key</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>",
      operationId: 'CreateCachePolicy2020_05_31',
    },
  })
  .get('/2020-05-31/origin-access-identity/cloudfront', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListCloudFrontOriginAccessIdentities2020_05_31Query,
    headers: _20200531Model.ListCloudFrontOriginAccessIdentities2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Lists origin access identities.',
      operationId: 'ListCloudFrontOriginAccessIdentities2020_05_31',
    },
  })
  .post('/2020-05-31/origin-access-identity/cloudfront', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateCloudFrontOriginAccessIdentity2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Creates a new origin access identity. If you\'re using Amazon S3 for your origin, you can use an origin access identity to require users to access your content using a CloudFront URL instead of the Amazon S3 URL. For more information about how to use origin access identities, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      operationId: 'CreateCloudFrontOriginAccessIdentity2020_05_31',
    },
  })
  .get('/2020-05-31/continuous-deployment-policy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListContinuousDeploymentPolicies2020_05_31Query,
    headers: _20200531Model.ListContinuousDeploymentPolicies2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of the continuous deployment policies in your Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListContinuousDeploymentPolicies2020_05_31',
    },
  })
  .post('/2020-05-31/continuous-deployment-policy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateContinuousDeploymentPolicy2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a continuous deployment policy that distributes traffic for a custom domain name to two different CloudFront distributions.</p> <p>To use a continuous deployment policy, first use <code>CopyDistribution</code> to create a staging distribution, then use <code>UpdateDistribution</code> to modify the staging distribution's configuration.</p> <p>After you create and update a staging distribution, you can use a continuous deployment policy to incrementally move traffic to the staging distribution. This workflow enables you to test changes to a distribution's configuration before moving all of your domain's production traffic to the new configuration.</p>",
      operationId: 'CreateContinuousDeploymentPolicy2020_05_31',
    },
  })
  .get('/2020-05-31/distribution', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListDistributions2020_05_31Query,
    headers: _20200531Model.ListDistributions2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'List CloudFront distributions.',
      operationId: 'ListDistributions2020_05_31',
    },
  })
  .post('/2020-05-31/distribution', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateDistribution2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
      498: t.Void(),
      499: t.Void(),
      500: t.Void(),
      501: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
      505: t.Void(),
      506: t.Void(),
      507: t.Void(),
      508: t.Void(),
      509: t.Void(),
      510: t.Void(),
      511: t.Void(),
      512: t.Void(),
      513: t.Void(),
      514: t.Void(),
      515: t.Void(),
      516: t.Void(),
      517: t.Void(),
      518: t.Void(),
      519: t.Void(),
      520: t.Void(),
      521: t.Void(),
      522: t.Void(),
      523: t.Void(),
      524: t.Void(),
      525: t.Void(),
      526: t.Void(),
      527: t.Void(),
      528: t.Void(),
      529: t.Void(),
      530: t.Void(),
      531: t.Void(),
      532: t.Void(),
      533: t.Void(),
      534: t.Void(),
      535: t.Void(),
      536: t.Void(),
      537: t.Void(),
      538: t.Void(),
      539: t.Void(),
      540: t.Void(),
      541: t.Void(),
      542: t.Void(),
      543: t.Void(),
      544: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Creates a CloudFront distribution.',
      operationId: 'CreateDistribution2020_05_31',
    },
  })
  .post('/2020-05-31/distribution#WithTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.CreateDistributionWithTags2020_05_31Query,
    headers: _20200531Model.CreateDistributionWithTags2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
      498: t.Void(),
      499: t.Void(),
      500: t.Void(),
      501: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
      505: t.Void(),
      506: t.Void(),
      507: t.Void(),
      508: t.Void(),
      509: t.Void(),
      510: t.Void(),
      511: t.Void(),
      512: t.Void(),
      513: t.Void(),
      514: t.Void(),
      515: t.Void(),
      516: t.Void(),
      517: t.Void(),
      518: t.Void(),
      519: t.Void(),
      520: t.Void(),
      521: t.Void(),
      522: t.Void(),
      523: t.Void(),
      524: t.Void(),
      525: t.Void(),
      526: t.Void(),
      527: t.Void(),
      528: t.Void(),
      529: t.Void(),
      530: t.Void(),
      531: t.Void(),
      532: t.Void(),
      533: t.Void(),
      534: t.Void(),
      535: t.Void(),
      536: t.Void(),
      537: t.Void(),
      538: t.Void(),
      539: t.Void(),
      540: t.Void(),
      541: t.Void(),
      542: t.Void(),
      543: t.Void(),
      544: t.Void(),
      545: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Create a new distribution with tags. This API operation requires the following IAM permissions:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CreateDistribution.html">CreateDistribution</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_TagResource.html">TagResource</a> </p> </li> </ul>',
      operationId: 'CreateDistributionWithTags2020_05_31',
    },
  })
  .get('/2020-05-31/field-level-encryption', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListFieldLevelEncryptionConfigs2020_05_31Query,
    headers: _20200531Model.ListFieldLevelEncryptionConfigs2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'List all field-level encryption configurations that have been created in CloudFront for this account.',
      operationId: 'ListFieldLevelEncryptionConfigs2020_05_31',
    },
  })
  .post('/2020-05-31/field-level-encryption', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateFieldLevelEncryptionConfig2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Create a new field-level encryption configuration.',
      operationId: 'CreateFieldLevelEncryptionConfig2020_05_31',
    },
  })
  .get('/2020-05-31/field-level-encryption-profile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListFieldLevelEncryptionProfiles2020_05_31Query,
    headers: _20200531Model.ListFieldLevelEncryptionProfiles2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Request a list of field-level encryption profiles that have been created in CloudFront for this account.',
      operationId: 'ListFieldLevelEncryptionProfiles2020_05_31',
    },
  })
  .post('/2020-05-31/field-level-encryption-profile', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateFieldLevelEncryptionProfile2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Create a field-level encryption profile.',
      operationId: 'CreateFieldLevelEncryptionProfile2020_05_31',
    },
  })
  .get('/2020-05-31/function', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListFunctions2020_05_31Query,
    headers: _20200531Model.ListFunctions2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of all CloudFront functions in your Amazon Web Services account.</p> <p>You can optionally apply a filter to return only the functions that are in the specified stage, either <code>DEVELOPMENT</code> or <code>LIVE</code>.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListFunctions2020_05_31',
    },
  })
  .post('/2020-05-31/function', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateFunction2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a CloudFront function.</p> <p>To create a function, you provide the function code and some configuration information about the function. The response contains an Amazon Resource Name (ARN) that uniquely identifies the function.</p> <p>When you create a function, it's in the <code>DEVELOPMENT</code> stage. In this stage, you can test the function with <code>TestFunction</code>, and update it with <code>UpdateFunction</code>.</p> <p>When you're ready to use your function with a CloudFront distribution, use <code>PublishFunction</code> to copy the function from the <code>DEVELOPMENT</code> stage to <code>LIVE</code>. When it's live, you can attach the function to a distribution's cache behavior, using the function's ARN.</p>",
      operationId: 'CreateFunction2020_05_31',
    },
  })
  .get(
    '/2020-05-31/distribution/:PrimaryDistributionId/invalidation',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.ListInvalidations2020_05_31Params,
      query: _20200531Model.ListInvalidations2020_05_31Query,
      headers: _20200531Model.ListInvalidations2020_05_31Headers,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
      detail: {
        tags: [],
        description: 'Lists invalidation batches.',
        operationId: 'ListInvalidations2020_05_31',
      },
    },
  )
  .post(
    '/2020-05-31/distribution/:PrimaryDistributionId/invalidation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.CreateInvalidation2020_05_31Params,
      headers: _20200531Model.CreateInvalidation2020_05_31Headers,
      response: {
        201: t.Void(),
        480: t.Void(),
        481: t.Void(),
        482: t.Void(),
        483: t.Void(),
        484: t.Void(),
        485: t.Void(),
        486: t.Void(),
      },
      detail: {
        tags: [],
        description: 'Create a new invalidation.',
        operationId: 'CreateInvalidation2020_05_31',
      },
    },
  )
  .get('/2020-05-31/key-group', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListKeyGroups2020_05_31Query,
    headers: _20200531Model.ListKeyGroups2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of key groups.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListKeyGroups2020_05_31',
    },
  })
  .post('/2020-05-31/key-group', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateKeyGroup2020_05_31Headers,
    response: { 201: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a key group that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p> <p>To create a key group, you must specify at least one public key for the key group. After you create a key group, you can reference it from one or more cache behaviors. When you reference a key group in a cache behavior, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      operationId: 'CreateKeyGroup2020_05_31',
    },
  })
  .get(
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.GetMonitoringSubscription2020_05_31Params,
      headers: _20200531Model.GetMonitoringSubscription2020_05_31Headers,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
      detail: {
        tags: [],
        description:
          'Gets information about whether additional CloudWatch metrics are enabled for the specified CloudFront distribution.',
        operationId: 'GetMonitoringSubscription2020_05_31',
      },
    },
  )
  .post(
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.CreateMonitoringSubscription2020_05_31Params,
      headers: _20200531Model.CreateMonitoringSubscription2020_05_31Headers,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
      detail: {
        tags: [],
        description:
          '<p>Enables additional CloudWatch metrics for the specified CloudFront distribution. The additional metrics incur an additional cost.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/viewing-cloudfront-metrics.html#monitoring-console.distributions-additional">Viewing additional CloudFront distribution metrics</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        operationId: 'CreateMonitoringSubscription2020_05_31',
      },
    },
  )
  .delete(
    '/2020-05-31/distributions/:DistributionId/monitoring-subscription',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.DeleteMonitoringSubscription2020_05_31Params,
      headers: _20200531Model.DeleteMonitoringSubscription2020_05_31Headers,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
      detail: {
        tags: [],
        description:
          'Disables additional CloudWatch metrics for the specified CloudFront distribution.',
        operationId: 'DeleteMonitoringSubscription2020_05_31',
      },
    },
  )
  .get('/2020-05-31/origin-access-control', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListOriginAccessControls2020_05_31Query,
    headers: _20200531Model.ListOriginAccessControls2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets the list of CloudFront origin access controls in this Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send another request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the next request.</p>',
      operationId: 'ListOriginAccessControls2020_05_31',
    },
  })
  .post('/2020-05-31/origin-access-control', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateOriginAccessControl2020_05_31Headers,
    response: { 201: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a new origin access control in CloudFront. After you create an origin access control, you can add it to an origin in a CloudFront distribution so that CloudFront sends authenticated (signed) requests to the origin.</p> <p>This makes it possible to block public access to the origin, allowing viewers (users) to access the origin\'s content only through CloudFront.</p> <p>For more information about using a CloudFront origin access control, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-origin.html">Restricting access to an Amazon Web Services origin</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      operationId: 'CreateOriginAccessControl2020_05_31',
    },
  })
  .get('/2020-05-31/origin-request-policy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListOriginRequestPolicies2020_05_31Query,
    headers: _20200531Model.ListOriginRequestPolicies2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of origin request policies.</p> <p>You can optionally apply a filter to return only the managed policies created by Amazon Web Services, or only the custom policies created in your Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListOriginRequestPolicies2020_05_31',
    },
  })
  .post('/2020-05-31/origin-request-policy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateOriginRequestPolicy2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an origin request policy.</p> <p>After you create an origin request policy, you can attach it to one or more cache behaviors. When it\'s attached to a cache behavior, the origin request policy determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can\'t find a valid object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p> <p>For more information about origin request policies, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html">Controlling origin requests</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      operationId: 'CreateOriginRequestPolicy2020_05_31',
    },
  })
  .get('/2020-05-31/public-key', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListPublicKeys2020_05_31Query,
    headers: _20200531Model.ListPublicKeys2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'List all public keys that have been added to CloudFront for this account.',
      operationId: 'ListPublicKeys2020_05_31',
    },
  })
  .post('/2020-05-31/public-key', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreatePublicKey2020_05_31Headers,
    response: { 201: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Uploads a public key to CloudFront that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
      operationId: 'CreatePublicKey2020_05_31',
    },
  })
  .get('/2020-05-31/realtime-log-config', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListRealtimeLogConfigs2020_05_31Query,
    headers: _20200531Model.ListRealtimeLogConfigs2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of real-time log configurations.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListRealtimeLogConfigs2020_05_31',
    },
  })
  .post('/2020-05-31/realtime-log-config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateRealtimeLogConfig2020_05_31Headers,
    response: { 201: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a real-time log configuration.</p> <p>After you create a real-time log configuration, you can attach it to one or more cache behaviors to send real-time log data to the specified Amazon Kinesis data stream.</p> <p>For more information about real-time log configurations, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      operationId: 'CreateRealtimeLogConfig2020_05_31',
    },
  })
  .get('/2020-05-31/response-headers-policy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListResponseHeadersPolicies2020_05_31Query,
    headers: _20200531Model.ListResponseHeadersPolicies2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of response headers policies.</p> <p>You can optionally apply a filter to get only the managed policies created by Amazon Web Services, or only the custom policies created in your Amazon Web Services account.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListResponseHeadersPolicies2020_05_31',
    },
  })
  .post('/2020-05-31/response-headers-policy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateResponseHeadersPolicy2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a response headers policy.</p> <p>A response headers policy contains information about a set of HTTP headers. To create a response headers policy, you provide some metadata about the policy and a set of configurations that specify the headers.</p> <p>After you create a response headers policy, you can use its ID to attach it to one or more cache behaviors in a CloudFront distribution. When it\'s attached to a cache behavior, the response headers policy affects the HTTP headers that CloudFront includes in HTTP responses to requests that match the cache behavior. CloudFront adds or removes response headers according to the configuration of the response headers policy.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html">Adding or removing HTTP headers in CloudFront responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      operationId: 'CreateResponseHeadersPolicy2020_05_31',
    },
  })
  .get('/2020-05-31/streaming-distribution', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListStreamingDistributions2020_05_31Query,
    headers: _20200531Model.ListStreamingDistributions2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'List streaming distributions.',
      operationId: 'ListStreamingDistributions2020_05_31',
    },
  })
  .post('/2020-05-31/streaming-distribution', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.CreateStreamingDistribution2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, <a href="http://forums.aws.amazon.com/ann.jspa?annID=7356">read the announcement</a> on the Amazon CloudFront discussion forum.',
      operationId: 'CreateStreamingDistribution2020_05_31',
    },
  })
  .post('/2020-05-31/streaming-distribution#WithTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.CreateStreamingDistributionWithTags2020_05_31Query,
    headers: _20200531Model.CreateStreamingDistributionWithTags2020_05_31Headers,
    response: {
      201: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'This API is deprecated. Amazon CloudFront is deprecating real-time messaging protocol (RTMP) distributions on December 31, 2020. For more information, <a href="http://forums.aws.amazon.com/ann.jspa?annID=7356">read the announcement</a> on the Amazon CloudFront discussion forum.',
      operationId: 'CreateStreamingDistributionWithTags2020_05_31',
    },
  })
  .get('/2020-05-31/cache-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetCachePolicy2020_05_31Params,
    headers: _20200531Model.GetCachePolicy2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a cache policy, including the following metadata:</p> <ul> <li> <p>The policy's identifier.</p> </li> <li> <p>The date and time when the policy was last modified.</p> </li> </ul> <p>To get a cache policy, you must provide the policy's identifier. If the cache policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the cache policy is not attached to a cache behavior, you can get the identifier using <code>ListCachePolicies</code>.</p>",
      operationId: 'GetCachePolicy2020_05_31',
    },
  })
  .put('/2020-05-31/cache-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateCachePolicy2020_05_31Params,
    headers: _20200531Model.UpdateCachePolicy2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Updates a cache policy configuration.</p> <p>When you update a cache policy configuration, all the fields are updated with the values provided in the request. You cannot update some fields independent of others. To update a cache policy configuration:</p> <ol> <li> <p>Use <code>GetCachePolicyConfig</code> to get the current configuration.</p> </li> <li> <p>Locally modify the fields in the cache policy configuration that you want to update.</p> </li> <li> <p>Call <code>UpdateCachePolicy</code> by providing the entire cache policy configuration, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      operationId: 'UpdateCachePolicy2020_05_31',
    },
  })
  .delete('/2020-05-31/cache-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteCachePolicy2020_05_31Params,
    headers: _20200531Model.DeleteCachePolicy2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a cache policy.</p> <p>You cannot delete a cache policy if it's attached to a cache behavior. First update your distributions to remove the cache policy from all cache behaviors, then delete the cache policy.</p> <p>To delete a cache policy, you must provide the policy's identifier and version. To get these values, you can use <code>ListCachePolicies</code> or <code>GetCachePolicy</code>.</p>",
      operationId: 'DeleteCachePolicy2020_05_31',
    },
  })
  .get('/2020-05-31/origin-access-identity/cloudfront/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetCloudFrontOriginAccessIdentity2020_05_31Params,
    headers: _20200531Model.GetCloudFrontOriginAccessIdentity2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the information about an origin access identity.',
      operationId: 'GetCloudFrontOriginAccessIdentity2020_05_31',
    },
  })
  .delete('/2020-05-31/origin-access-identity/cloudfront/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteCloudFrontOriginAccessIdentity2020_05_31Params,
    headers: _20200531Model.DeleteCloudFrontOriginAccessIdentity2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Delete an origin access identity.',
      operationId: 'DeleteCloudFrontOriginAccessIdentity2020_05_31',
    },
  })
  .get('/2020-05-31/continuous-deployment-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetContinuousDeploymentPolicy2020_05_31Params,
    headers: _20200531Model.GetContinuousDeploymentPolicy2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Gets a continuous deployment policy, including metadata (the policy's identifier and the date and time when the policy was last modified).",
      operationId: 'GetContinuousDeploymentPolicy2020_05_31',
    },
  })
  .put('/2020-05-31/continuous-deployment-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateContinuousDeploymentPolicy2020_05_31Params,
    headers: _20200531Model.UpdateContinuousDeploymentPolicy2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Updates a continuous deployment policy. You can update a continuous deployment policy to enable or disable it, to change the percentage of traffic that it sends to the staging distribution, or to change the staging distribution that it sends traffic to.</p> <p>When you update a continuous deployment policy configuration, all the fields are updated with the values that are provided in the request. You cannot update some fields independent of others. To update a continuous deployment policy configuration:</p> <ol> <li> <p>Use <code>GetContinuousDeploymentPolicyConfig</code> to get the current configuration.</p> </li> <li> <p>Locally modify the fields in the continuous deployment policy configuration that you want to update.</p> </li> <li> <p>Use <code>UpdateContinuousDeploymentPolicy</code>, providing the entire continuous deployment policy configuration, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      operationId: 'UpdateContinuousDeploymentPolicy2020_05_31',
    },
  })
  .delete('/2020-05-31/continuous-deployment-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteContinuousDeploymentPolicy2020_05_31Params,
    headers: _20200531Model.DeleteContinuousDeploymentPolicy2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a continuous deployment policy.</p> <p>You cannot delete a continuous deployment policy that's attached to a primary distribution. First update your distribution to remove the continuous deployment policy, then you can delete the policy.</p>",
      operationId: 'DeleteContinuousDeploymentPolicy2020_05_31',
    },
  })
  .get('/2020-05-31/distribution/:PrimaryDistributionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetDistribution2020_05_31Params,
    headers: _20200531Model.GetDistribution2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the information about a distribution.',
      operationId: 'GetDistribution2020_05_31',
    },
  })
  .delete('/2020-05-31/distribution/:PrimaryDistributionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteDistribution2020_05_31Params,
    headers: _20200531Model.DeleteDistribution2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Delete a distribution.',
      operationId: 'DeleteDistribution2020_05_31',
    },
  })
  .get('/2020-05-31/field-level-encryption/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetFieldLevelEncryption2020_05_31Params,
    headers: _20200531Model.GetFieldLevelEncryption2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the field-level encryption configuration information.',
      operationId: 'GetFieldLevelEncryption2020_05_31',
    },
  })
  .delete('/2020-05-31/field-level-encryption/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteFieldLevelEncryptionConfig2020_05_31Params,
    headers: _20200531Model.DeleteFieldLevelEncryptionConfig2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Remove a field-level encryption configuration.',
      operationId: 'DeleteFieldLevelEncryptionConfig2020_05_31',
    },
  })
  .get('/2020-05-31/field-level-encryption-profile/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetFieldLevelEncryptionProfile2020_05_31Params,
    headers: _20200531Model.GetFieldLevelEncryptionProfile2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the field-level encryption profile information.',
      operationId: 'GetFieldLevelEncryptionProfile2020_05_31',
    },
  })
  .delete('/2020-05-31/field-level-encryption-profile/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteFieldLevelEncryptionProfile2020_05_31Params,
    headers: _20200531Model.DeleteFieldLevelEncryptionProfile2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Remove a field-level encryption profile.',
      operationId: 'DeleteFieldLevelEncryptionProfile2020_05_31',
    },
  })
  .get('/2020-05-31/key-group/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetKeyGroup2020_05_31Params,
    headers: _20200531Model.GetKeyGroup2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a key group, including the date and time when the key group was last modified.</p> <p>To get a key group, you must provide the key group's identifier. If the key group is referenced in a distribution's cache behavior, you can get the key group's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the key group is not referenced in a cache behavior, you can get the identifier using <code>ListKeyGroups</code>.</p>",
      operationId: 'GetKeyGroup2020_05_31',
    },
  })
  .put('/2020-05-31/key-group/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateKeyGroup2020_05_31Params,
    headers: _20200531Model.UpdateKeyGroup2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Updates a key group.</p> <p>When you update a key group, all the fields are updated with the values provided in the request. You cannot update some fields independent of others. To update a key group:</p> <ol> <li> <p>Get the current key group with <code>GetKeyGroup</code> or <code>GetKeyGroupConfig</code>.</p> </li> <li> <p>Locally modify the fields in the key group that you want to update. For example, add or remove public key IDs.</p> </li> <li> <p>Call <code>UpdateKeyGroup</code> with the entire key group object, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      operationId: 'UpdateKeyGroup2020_05_31',
    },
  })
  .delete('/2020-05-31/key-group/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteKeyGroup2020_05_31Params,
    headers: _20200531Model.DeleteKeyGroup2020_05_31Headers,
    response: { 204: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deletes a key group.</p> <p>You cannot delete a key group that is referenced in a cache behavior. First update your distributions to remove the key group from all cache behaviors, then delete the key group.</p> <p>To delete a key group, you must provide the key group's identifier and version. To get these values, use <code>ListKeyGroups</code> followed by <code>GetKeyGroup</code> or <code>GetKeyGroupConfig</code>.</p>",
      operationId: 'DeleteKeyGroup2020_05_31',
    },
  })
  .get('/2020-05-31/origin-access-control/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetOriginAccessControl2020_05_31Params,
    headers: _20200531Model.GetOriginAccessControl2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Gets a CloudFront origin access control, including its unique identifier.',
      operationId: 'GetOriginAccessControl2020_05_31',
    },
  })
  .delete('/2020-05-31/origin-access-control/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteOriginAccessControl2020_05_31Params,
    headers: _20200531Model.DeleteOriginAccessControl2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a CloudFront origin access control.</p> <p>You cannot delete an origin access control if it's in use. First, update all distributions to remove the origin access control from all origins, then delete the origin access control.</p>",
      operationId: 'DeleteOriginAccessControl2020_05_31',
    },
  })
  .get('/2020-05-31/origin-request-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetOriginRequestPolicy2020_05_31Params,
    headers: _20200531Model.GetOriginRequestPolicy2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets an origin request policy, including the following metadata:</p> <ul> <li> <p>The policy's identifier.</p> </li> <li> <p>The date and time when the policy was last modified.</p> </li> </ul> <p>To get an origin request policy, you must provide the policy's identifier. If the origin request policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the origin request policy is not attached to a cache behavior, you can get the identifier using <code>ListOriginRequestPolicies</code>.</p>",
      operationId: 'GetOriginRequestPolicy2020_05_31',
    },
  })
  .put('/2020-05-31/origin-request-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateOriginRequestPolicy2020_05_31Params,
    headers: _20200531Model.UpdateOriginRequestPolicy2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Updates an origin request policy configuration.</p> <p>When you update an origin request policy configuration, all the fields are updated with the values provided in the request. You cannot update some fields independent of others. To update an origin request policy configuration:</p> <ol> <li> <p>Use <code>GetOriginRequestPolicyConfig</code> to get the current configuration.</p> </li> <li> <p>Locally modify the fields in the origin request policy configuration that you want to update.</p> </li> <li> <p>Call <code>UpdateOriginRequestPolicy</code> by providing the entire origin request policy configuration, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      operationId: 'UpdateOriginRequestPolicy2020_05_31',
    },
  })
  .delete('/2020-05-31/origin-request-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteOriginRequestPolicy2020_05_31Params,
    headers: _20200531Model.DeleteOriginRequestPolicy2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes an origin request policy.</p> <p>You cannot delete an origin request policy if it's attached to any cache behaviors. First update your distributions to remove the origin request policy from all cache behaviors, then delete the origin request policy.</p> <p>To delete an origin request policy, you must provide the policy's identifier and version. To get the identifier, you can use <code>ListOriginRequestPolicies</code> or <code>GetOriginRequestPolicy</code>.</p>",
      operationId: 'DeleteOriginRequestPolicy2020_05_31',
    },
  })
  .get('/2020-05-31/public-key/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetPublicKey2020_05_31Params,
    headers: _20200531Model.GetPublicKey2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: { tags: [], description: 'Gets a public key.', operationId: 'GetPublicKey2020_05_31' },
  })
  .delete('/2020-05-31/public-key/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeletePublicKey2020_05_31Params,
    headers: _20200531Model.DeletePublicKey2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Remove a public key you previously added to CloudFront.',
      operationId: 'DeletePublicKey2020_05_31',
    },
  })
  .post('/2020-05-31/delete-realtime-log-config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.DeleteRealtimeLogConfig2020_05_31Headers,
    response: { 204: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Deletes a real-time log configuration.</p> <p>You cannot delete a real-time log configuration if it's attached to a cache behavior. First update your distributions to remove the real-time log configuration from all cache behaviors, then delete the real-time log configuration.</p> <p>To delete a real-time log configuration, you can provide the configuration's name or its Amazon Resource Name (ARN). You must provide at least one. If you provide both, CloudFront uses the name to identify the real-time log configuration to delete.</p>",
      operationId: 'DeleteRealtimeLogConfig2020_05_31',
    },
  })
  .get('/2020-05-31/response-headers-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetResponseHeadersPolicy2020_05_31Params,
    headers: _20200531Model.GetResponseHeadersPolicy2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a response headers policy, including metadata (the policy's identifier and the date and time when the policy was last modified).</p> <p>To get a response headers policy, you must provide the policy's identifier. If the response headers policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the response headers policy is not attached to a cache behavior, you can get the identifier using <code>ListResponseHeadersPolicies</code>.</p>",
      operationId: 'GetResponseHeadersPolicy2020_05_31',
    },
  })
  .put('/2020-05-31/response-headers-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateResponseHeadersPolicy2020_05_31Params,
    headers: _20200531Model.UpdateResponseHeadersPolicy2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Updates a response headers policy.</p> <p>When you update a response headers policy, the entire policy is replaced. You cannot update some policy fields independent of others. To update a response headers policy configuration:</p> <ol> <li> <p>Use <code>GetResponseHeadersPolicyConfig</code> to get the current policy's configuration.</p> </li> <li> <p>Modify the fields in the response headers policy configuration that you want to update.</p> </li> <li> <p>Call <code>UpdateResponseHeadersPolicy</code>, providing the entire response headers policy configuration, including the fields that you modified and those that you didn't.</p> </li> </ol>",
      operationId: 'UpdateResponseHeadersPolicy2020_05_31',
    },
  })
  .delete('/2020-05-31/response-headers-policy/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteResponseHeadersPolicy2020_05_31Params,
    headers: _20200531Model.DeleteResponseHeadersPolicy2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a response headers policy.</p> <p>You cannot delete a response headers policy if it's attached to a cache behavior. First update your distributions to remove the response headers policy from all cache behaviors, then delete the response headers policy.</p> <p>To delete a response headers policy, you must provide the policy's identifier and version. To get these values, you can use <code>ListResponseHeadersPolicies</code> or <code>GetResponseHeadersPolicy</code>.</p>",
      operationId: 'DeleteResponseHeadersPolicy2020_05_31',
    },
  })
  .get('/2020-05-31/streaming-distribution/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetStreamingDistribution2020_05_31Params,
    headers: _20200531Model.GetStreamingDistribution2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about a specified RTMP distribution, including the distribution configuration.',
      operationId: 'GetStreamingDistribution2020_05_31',
    },
  })
  .delete('/2020-05-31/streaming-distribution/:Id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DeleteStreamingDistribution2020_05_31Params,
    headers: _20200531Model.DeleteStreamingDistribution2020_05_31Headers,
    response: {
      204: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Delete a streaming distribution. To delete an RTMP distribution using the CloudFront API, perform the following steps.</p> <p> <b>To delete an RTMP distribution using the CloudFront API</b>:</p> <ol> <li> <p>Disable the RTMP distribution.</p> </li> <li> <p>Submit a <code>GET Streaming Distribution Config</code> request to get the current configuration and the <code>Etag</code> header for the distribution. </p> </li> <li> <p>Update the XML document that was returned in the response to your <code>GET Streaming Distribution Config</code> request to change the value of <code>Enabled</code> to <code>false</code>.</p> </li> <li> <p>Submit a <code>PUT Streaming Distribution Config</code> request to update the configuration for your distribution. In the request body, include the XML document that you updated in Step 3. Then set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Streaming Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to the <code>PUT Streaming Distribution Config</code> request to confirm that the distribution was successfully disabled.</p> </li> <li> <p>Submit a <code>GET Streaming Distribution Config</code> request to confirm that your changes have propagated. When propagation is complete, the value of <code>Status</code> is <code>Deployed</code>.</p> </li> <li> <p>Submit a <code>DELETE Streaming Distribution</code> request. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Streaming Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to your <code>DELETE Streaming Distribution</code> request to confirm that the distribution was successfully deleted.</p> </li> </ol> <p>For information about deleting a distribution using the CloudFront console, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowToDeleteDistribution.html">Deleting a Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      operationId: 'DeleteStreamingDistribution2020_05_31',
    },
  })
  .get('/2020-05-31/function/:Name/describe', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.DescribeFunction2020_05_31Params,
    query: _20200531Model.DescribeFunction2020_05_31Query,
    headers: _20200531Model.DescribeFunction2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets configuration information and metadata about a CloudFront function, but not the function's code. To get a function's code, use <code>GetFunction</code>.</p> <p>To get configuration information and metadata about a function, you must provide the function's name and stage. To get these values, you can use <code>ListFunctions</code>.</p>",
      operationId: 'DescribeFunction2020_05_31',
    },
  })
  .get('/2020-05-31/cache-policy/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetCachePolicyConfig2020_05_31Params,
    headers: _20200531Model.GetCachePolicyConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a cache policy configuration.</p> <p>To get a cache policy configuration, you must provide the policy's identifier. If the cache policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the cache policy is not attached to a cache behavior, you can get the identifier using <code>ListCachePolicies</code>.</p>",
      operationId: 'GetCachePolicyConfig2020_05_31',
    },
  })
  .get('/2020-05-31/origin-access-identity/cloudfront/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetCloudFrontOriginAccessIdentityConfig2020_05_31Params,
    headers: _20200531Model.GetCloudFrontOriginAccessIdentityConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the configuration information about an origin access identity.',
      operationId: 'GetCloudFrontOriginAccessIdentityConfig2020_05_31',
    },
  })
  .put('/2020-05-31/origin-access-identity/cloudfront/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateCloudFrontOriginAccessIdentity2020_05_31Params,
    headers: _20200531Model.UpdateCloudFrontOriginAccessIdentity2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Update an origin access identity.',
      operationId: 'UpdateCloudFrontOriginAccessIdentity2020_05_31',
    },
  })
  .get('/2020-05-31/continuous-deployment-policy/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetContinuousDeploymentPolicyConfig2020_05_31Params,
    headers: _20200531Model.GetContinuousDeploymentPolicyConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Gets configuration information about a continuous deployment policy.',
      operationId: 'GetContinuousDeploymentPolicyConfig2020_05_31',
    },
  })
  .get('/2020-05-31/distribution/:PrimaryDistributionId/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetDistributionConfig2020_05_31Params,
    headers: _20200531Model.GetDistributionConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the configuration information about a distribution.',
      operationId: 'GetDistributionConfig2020_05_31',
    },
  })
  .put('/2020-05-31/distribution/:PrimaryDistributionId/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateDistribution2020_05_31Params,
    headers: _20200531Model.UpdateDistribution2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
      495: t.Void(),
      496: t.Void(),
      497: t.Void(),
      498: t.Void(),
      499: t.Void(),
      500: t.Void(),
      501: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
      505: t.Void(),
      506: t.Void(),
      507: t.Void(),
      508: t.Void(),
      509: t.Void(),
      510: t.Void(),
      511: t.Void(),
      512: t.Void(),
      513: t.Void(),
      514: t.Void(),
      515: t.Void(),
      516: t.Void(),
      517: t.Void(),
      518: t.Void(),
      519: t.Void(),
      520: t.Void(),
      521: t.Void(),
      522: t.Void(),
      523: t.Void(),
      524: t.Void(),
      525: t.Void(),
      526: t.Void(),
      527: t.Void(),
      528: t.Void(),
      529: t.Void(),
      530: t.Void(),
      531: t.Void(),
      532: t.Void(),
      533: t.Void(),
      534: t.Void(),
      535: t.Void(),
      536: t.Void(),
      537: t.Void(),
      538: t.Void(),
      539: t.Void(),
      540: t.Void(),
      541: t.Void(),
      542: t.Void(),
      543: t.Void(),
      544: t.Void(),
      545: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Updates the configuration for a CloudFront distribution.</p> <p>The update process includes getting the current distribution configuration, updating it to make your changes, and then submitting an <code>UpdateDistribution</code> request to make the updates.</p> <p> <b>To update a web distribution using the CloudFront API</b> </p> <ol> <li> <p>Use <code>GetDistributionConfig</code> to get the current configuration, including the version identifier (<code>ETag</code>).</p> </li> <li> <p>Update the distribution configuration that was returned in the response. Note the following important requirements and restrictions:</p> <ul> <li> <p>You must rename the <code>ETag</code> field to <code>IfMatch</code>, leaving the value unchanged. (Set the value of <code>IfMatch</code> to the value of <code>ETag</code>, then remove the <code>ETag</code> field.)</p> </li> <li> <p>You can't change the value of <code>CallerReference</code>.</p> </li> </ul> </li> <li> <p>Submit an <code>UpdateDistribution</code> request, providing the distribution configuration. The new configuration replaces the existing configuration. The values that you specify in an <code>UpdateDistribution</code> request are not merged into your existing configuration. Make sure to include all fields: the ones that you modified and also the ones that you didn't.</p> </li> </ol>",
      operationId: 'UpdateDistribution2020_05_31',
    },
  })
  .get('/2020-05-31/field-level-encryption/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetFieldLevelEncryptionConfig2020_05_31Params,
    headers: _20200531Model.GetFieldLevelEncryptionConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the field-level encryption configuration information.',
      operationId: 'GetFieldLevelEncryptionConfig2020_05_31',
    },
  })
  .put('/2020-05-31/field-level-encryption/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateFieldLevelEncryptionConfig2020_05_31Params,
    headers: _20200531Model.UpdateFieldLevelEncryptionConfig2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Update a field-level encryption configuration.',
      operationId: 'UpdateFieldLevelEncryptionConfig2020_05_31',
    },
  })
  .get('/2020-05-31/field-level-encryption-profile/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetFieldLevelEncryptionProfileConfig2020_05_31Params,
    headers: _20200531Model.GetFieldLevelEncryptionProfileConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the field-level encryption profile configuration information.',
      operationId: 'GetFieldLevelEncryptionProfileConfig2020_05_31',
    },
  })
  .put('/2020-05-31/field-level-encryption-profile/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateFieldLevelEncryptionProfile2020_05_31Params,
    headers: _20200531Model.UpdateFieldLevelEncryptionProfile2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Update a field-level encryption profile.',
      operationId: 'UpdateFieldLevelEncryptionProfile2020_05_31',
    },
  })
  .get('/2020-05-31/function/:Name', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetFunction2020_05_31Params,
    query: _20200531Model.GetFunction2020_05_31Query,
    headers: _20200531Model.GetFunction2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets the code of a CloudFront function. To get configuration information and metadata about a function, use <code>DescribeFunction</code>.</p> <p>To get a function's code, you must provide the function's name and stage. To get these values, you can use <code>ListFunctions</code>.</p>",
      operationId: 'GetFunction2020_05_31',
    },
  })
  .get(
    '/2020-05-31/distribution/:PrimaryDistributionId/invalidation/:Id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.GetInvalidation2020_05_31Params,
      headers: _20200531Model.GetInvalidation2020_05_31Headers,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
      detail: {
        tags: [],
        description: 'Get the information about an invalidation.',
        operationId: 'GetInvalidation2020_05_31',
      },
    },
  )
  .get('/2020-05-31/key-group/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetKeyGroupConfig2020_05_31Params,
    headers: _20200531Model.GetKeyGroupConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a key group configuration.</p> <p>To get a key group configuration, you must provide the key group's identifier. If the key group is referenced in a distribution's cache behavior, you can get the key group's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the key group is not referenced in a cache behavior, you can get the identifier using <code>ListKeyGroups</code>.</p>",
      operationId: 'GetKeyGroupConfig2020_05_31',
    },
  })
  .get('/2020-05-31/origin-access-control/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetOriginAccessControlConfig2020_05_31Params,
    headers: _20200531Model.GetOriginAccessControlConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Gets a CloudFront origin access control configuration.',
      operationId: 'GetOriginAccessControlConfig2020_05_31',
    },
  })
  .put('/2020-05-31/origin-access-control/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateOriginAccessControl2020_05_31Params,
    headers: _20200531Model.UpdateOriginAccessControl2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Updates a CloudFront origin access control.',
      operationId: 'UpdateOriginAccessControl2020_05_31',
    },
  })
  .get('/2020-05-31/origin-request-policy/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetOriginRequestPolicyConfig2020_05_31Params,
    headers: _20200531Model.GetOriginRequestPolicyConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets an origin request policy configuration.</p> <p>To get an origin request policy configuration, you must provide the policy's identifier. If the origin request policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the origin request policy is not attached to a cache behavior, you can get the identifier using <code>ListOriginRequestPolicies</code>.</p>",
      operationId: 'GetOriginRequestPolicyConfig2020_05_31',
    },
  })
  .get('/2020-05-31/public-key/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetPublicKeyConfig2020_05_31Params,
    headers: _20200531Model.GetPublicKeyConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Gets a public key configuration.',
      operationId: 'GetPublicKeyConfig2020_05_31',
    },
  })
  .put('/2020-05-31/public-key/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdatePublicKey2020_05_31Params,
    headers: _20200531Model.UpdatePublicKey2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Update public key information. Note that the only value you can change is the comment.',
      operationId: 'UpdatePublicKey2020_05_31',
    },
  })
  .post('/2020-05-31/get-realtime-log-config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.GetRealtimeLogConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a real-time log configuration.</p> <p>To get a real-time log configuration, you can provide the configuration's name or its Amazon Resource Name (ARN). You must provide at least one. If you provide both, CloudFront uses the name to identify the real-time log configuration to get.</p>",
      operationId: 'GetRealtimeLogConfig2020_05_31',
    },
  })
  .get('/2020-05-31/response-headers-policy/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetResponseHeadersPolicyConfig2020_05_31Params,
    headers: _20200531Model.GetResponseHeadersPolicyConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a response headers policy configuration.</p> <p>To get a response headers policy configuration, you must provide the policy's identifier. If the response headers policy is attached to a distribution's cache behavior, you can get the policy's identifier using <code>ListDistributions</code> or <code>GetDistribution</code>. If the response headers policy is not attached to a cache behavior, you can get the identifier using <code>ListResponseHeadersPolicies</code>.</p>",
      operationId: 'GetResponseHeadersPolicyConfig2020_05_31',
    },
  })
  .get('/2020-05-31/streaming-distribution/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.GetStreamingDistributionConfig2020_05_31Params,
    headers: _20200531Model.GetStreamingDistributionConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Get the configuration information about a streaming distribution.',
      operationId: 'GetStreamingDistributionConfig2020_05_31',
    },
  })
  .put('/2020-05-31/streaming-distribution/:Id/config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.UpdateStreamingDistribution2020_05_31Params,
    headers: _20200531Model.UpdateStreamingDistribution2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Update a streaming distribution.',
      operationId: 'UpdateStreamingDistribution2020_05_31',
    },
  })
  .get('/2020-05-31/conflicting-alias#DistributionId&Alias', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListConflictingAliases2020_05_31Query,
    headers: _20200531Model.ListConflictingAliases2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of aliases (also called CNAMEs or alternate domain names) that conflict or overlap with the provided alias, and the associated CloudFront distributions and Amazon Web Services accounts for each conflicting alias. In the returned list, the distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don\'t own.</p> <p>Use this operation to find aliases that are in use in CloudFront that conflict or overlap with the provided alias. For example, if you provide <code>www.example.com</code> as input, the returned list can include <code>www.example.com</code> and the overlapping wildcard alternate domain name (<code>*.example.com</code>), if they exist. If you provide <code>*.example.com</code> as input, the returned list can include <code>*.example.com</code> and any alternate domain names covered by that wildcard (for example, <code>www.example.com</code>, <code>test.example.com</code>, <code>dev.example.com</code>, and so on), if they exist.</p> <p>To list conflicting aliases, you provide the alias to search and the ID of a distribution in your account that has an attached SSL/TLS certificate that includes the provided alias. For more information, including how to set up the distribution and certificate, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html#alternate-domain-names-move">Moving an alternate domain name to a different distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListConflictingAliases2020_05_31',
    },
  })
  .get(
    '/2020-05-31/distributionsByCachePolicyId/:CachePolicyId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.ListDistributionsByCachePolicyId2020_05_31Params,
      query: _20200531Model.ListDistributionsByCachePolicyId2020_05_31Query,
      headers: _20200531Model.ListDistributionsByCachePolicyId2020_05_31Headers,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
      detail: {
        tags: [],
        description:
          "<p>Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified cache policy.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>",
        operationId: 'ListDistributionsByCachePolicyId2020_05_31',
      },
    },
  )
  .get('/2020-05-31/distributionsByKeyGroupId/:KeyGroupId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.ListDistributionsByKeyGroup2020_05_31Params,
    query: _20200531Model.ListDistributionsByKeyGroup2020_05_31Query,
    headers: _20200531Model.ListDistributionsByKeyGroup2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of distribution IDs for distributions that have a cache behavior that references the specified key group.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>',
      operationId: 'ListDistributionsByKeyGroup2020_05_31',
    },
  })
  .get(
    '/2020-05-31/distributionsByOriginRequestPolicyId/:OriginRequestPolicyId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.ListDistributionsByOriginRequestPolicyId2020_05_31Params,
      query: _20200531Model.ListDistributionsByOriginRequestPolicyId2020_05_31Query,
      headers: _20200531Model.ListDistributionsByOriginRequestPolicyId2020_05_31Headers,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
      detail: {
        tags: [],
        description:
          "<p>Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified origin request policy.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>",
        operationId: 'ListDistributionsByOriginRequestPolicyId2020_05_31',
      },
    },
  )
  .post('/2020-05-31/distributionsByRealtimeLogConfig', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.ListDistributionsByRealtimeLogConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Gets a list of distributions that have a cache behavior that's associated with the specified real-time log configuration.</p> <p>You can specify the real-time log configuration by its name or its Amazon Resource Name (ARN). You must provide at least one. If you provide both, CloudFront uses the name to identify the real-time log configuration to list distributions for.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>",
      operationId: 'ListDistributionsByRealtimeLogConfig2020_05_31',
    },
  })
  .get(
    '/2020-05-31/distributionsByResponseHeadersPolicyId/:ResponseHeadersPolicyId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.ListDistributionsByResponseHeadersPolicyId2020_05_31Params,
      query: _20200531Model.ListDistributionsByResponseHeadersPolicyId2020_05_31Query,
      headers: _20200531Model.ListDistributionsByResponseHeadersPolicyId2020_05_31Headers,
      response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
      detail: {
        tags: [],
        description:
          "<p>Gets a list of distribution IDs for distributions that have a cache behavior that's associated with the specified response headers policy.</p> <p>You can optionally specify the maximum number of items to receive in the response. If the total number of items in the list exceeds the maximum that you specify, or the default maximum, the response is paginated. To get the next page of items, send a subsequent request that specifies the <code>NextMarker</code> value from the current response as the <code>Marker</code> value in the subsequent request.</p>",
        operationId: 'ListDistributionsByResponseHeadersPolicyId2020_05_31',
      },
    },
  )
  .get('/2020-05-31/distributionsByWebACLId/:WebACLId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.ListDistributionsByWebACLId2020_05_31Params,
    query: _20200531Model.ListDistributionsByWebACLId2020_05_31Query,
    headers: _20200531Model.ListDistributionsByWebACLId2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'List the distributions that are associated with a specified WAF web ACL.',
      operationId: 'ListDistributionsByWebACLId2020_05_31',
    },
  })
  .get('/2020-05-31/tagging#Resource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.ListTagsForResource2020_05_31Query,
    headers: _20200531Model.ListTagsForResource2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'List tags for a CloudFront resource.',
      operationId: 'ListTagsForResource2020_05_31',
    },
  })
  .post('/2020-05-31/function/:Name/publish#If-Match', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.PublishFunction2020_05_31Params,
    headers: _20200531Model.PublishFunction2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Publishes a CloudFront function by copying the function code from the <code>DEVELOPMENT</code> stage to <code>LIVE</code>. This automatically updates all cache behaviors that are using this function to use the newly published copy in the <code>LIVE</code> stage.</p> <p>When a function is published to the <code>LIVE</code> stage, you can attach the function to a distribution's cache behavior, using the function's Amazon Resource Name (ARN).</p> <p>To publish a function, you must provide the function's name and version (<code>ETag</code> value). To get these values, you can use <code>ListFunctions</code> and <code>DescribeFunction</code>.</p>",
      operationId: 'PublishFunction2020_05_31',
    },
  })
  .post('/2020-05-31/tagging#Operation=Tag&Resource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.TagResource2020_05_31Query,
    headers: _20200531Model.TagResource2020_05_31Headers,
    response: { 204: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Add tags to a CloudFront resource.',
      operationId: 'TagResource2020_05_31',
    },
  })
  .post('/2020-05-31/function/:Name/test#If-Match', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200531Model.TestFunction2020_05_31Params,
    headers: _20200531Model.TestFunction2020_05_31Headers,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Tests a CloudFront function.</p> <p>To test a function, you provide an <i>event object</i> that represents an HTTP request or response that your CloudFront distribution could receive in production. CloudFront runs the function, passing it the event object that you provided, and returns the function's result (the modified event object) in the response. The response also contains function logs and error messages, if any exist. For more information about testing functions, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/managing-functions.html#test-function\">Testing functions</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>To test a function, you provide the function's name and version (<code>ETag</code> value) along with the event object. To get the function's name and version, you can use <code>ListFunctions</code> and <code>DescribeFunction</code>.</p>",
      operationId: 'TestFunction2020_05_31',
    },
  })
  .post('/2020-05-31/tagging#Operation=Untag&Resource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200531Model.UntagResource2020_05_31Query,
    headers: _20200531Model.UntagResource2020_05_31Headers,
    response: { 204: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Remove tags from a CloudFront resource.',
      operationId: 'UntagResource2020_05_31',
    },
  })
  .put(
    '/2020-05-31/distribution/:PrimaryDistributionId/promote-staging-config',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200531Model.UpdateDistributionWithStagingConfig2020_05_31Params,
      query: _20200531Model.UpdateDistributionWithStagingConfig2020_05_31Query,
      headers: _20200531Model.UpdateDistributionWithStagingConfig2020_05_31Headers,
      response: {
        200: t.Void(),
        480: t.Void(),
        481: t.Void(),
        482: t.Void(),
        483: t.Void(),
        484: t.Void(),
        485: t.Void(),
        486: t.Void(),
        487: t.Void(),
        488: t.Void(),
        489: t.Void(),
        490: t.Void(),
        491: t.Void(),
        492: t.Void(),
        493: t.Void(),
        494: t.Void(),
        495: t.Void(),
        496: t.Void(),
        497: t.Void(),
        498: t.Void(),
        499: t.Void(),
        500: t.Void(),
        501: t.Void(),
        502: t.Void(),
        503: t.Void(),
        504: t.Void(),
        505: t.Void(),
        506: t.Void(),
        507: t.Void(),
        508: t.Void(),
        509: t.Void(),
        510: t.Void(),
        511: t.Void(),
        512: t.Void(),
        513: t.Void(),
        514: t.Void(),
        515: t.Void(),
        516: t.Void(),
        517: t.Void(),
        518: t.Void(),
        519: t.Void(),
        520: t.Void(),
        521: t.Void(),
        522: t.Void(),
        523: t.Void(),
        524: t.Void(),
        525: t.Void(),
        526: t.Void(),
        527: t.Void(),
        528: t.Void(),
        529: t.Void(),
        530: t.Void(),
        531: t.Void(),
        532: t.Void(),
        533: t.Void(),
        534: t.Void(),
        535: t.Void(),
        536: t.Void(),
        537: t.Void(),
        538: t.Void(),
        539: t.Void(),
        540: t.Void(),
      },
      detail: {
        tags: [],
        description:
          '<p>Copies the staging distribution\'s configuration to its corresponding primary distribution. The primary distribution retains its <code>Aliases</code> (also known as alternate domain names or CNAMEs) and <code>ContinuousDeploymentPolicyId</code> value, but otherwise its configuration is overwritten to match the staging distribution.</p> <p>You can use this operation in a continuous deployment workflow after you have tested configuration changes on the staging distribution. After using a continuous deployment policy to move a portion of your domain name\'s traffic to the staging distribution and verifying that it works as intended, you can use this operation to copy the staging distribution\'s configuration to the primary distribution. This action will disable the continuous deployment policy and move your domain\'s traffic back to the primary distribution.</p> <p>This API operation requires the following IAM permissions:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_GetDistribution.html">GetDistribution</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_UpdateDistribution.html">UpdateDistribution</a> </p> </li> </ul>',
        operationId: 'UpdateDistributionWithStagingConfig2020_05_31',
      },
    },
  )
  .put('/2020-05-31/realtime-log-config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20200531Model.UpdateRealtimeLogConfig2020_05_31Headers,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Updates a real-time log configuration.</p> <p>When you update a real-time log configuration, all the parameters are updated with the values provided in the request. You cannot update some parameters independent of others. To update a real-time log configuration:</p> <ol> <li> <p>Call <code>GetRealtimeLogConfig</code> to get the current real-time log configuration.</p> </li> <li> <p>Locally modify the parameters in the real-time log configuration that you want to update.</p> </li> <li> <p>Call this API (<code>UpdateRealtimeLogConfig</code>) by providing the entire real-time log configuration, including the parameters that you modified and those that you didn't.</p> </li> </ol> <p>You cannot update a real-time log configuration's <code>Name</code> or <code>ARN</code>.</p>",
      operationId: 'UpdateRealtimeLogConfig2020_05_31',
    },
  })
