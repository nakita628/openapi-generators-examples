import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  FeatureSchema,
  ItemEntitlementSchema,
} from '../../components/schemas'
import { FeaturesModel } from './model'

export const features = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Feature: FeatureSchema,
    ItemEntitlement: ItemEntitlementSchema,
  })
  .get('/features', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FeaturesModel.list_featuresQuery,
    headers: FeaturesModel.list_featuresHeaders,
    response: {
      200: FeaturesModel.list_featuresResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'List features',
      description:
        'Retrieves a list of features meeting **all**\nthe conditions specified in the filter parameters.\n',
      operationId: 'list_features',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/features', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FeaturesModel.create_a_featureHeaders,
    body: FeaturesModel.create_a_featureBody,
    response: {
      200: FeaturesModel.create_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'Create a feature',
      description:
        'Creates a new feature.  \n**Note:** This operation creates non-metered features only. To create a metered feature, use the [Create a metered feature](/docs/api/metered_features#create_a_metered_feature) operation.\n',
      operationId: 'create_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/features/:feature-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.delete_a_featureParams,
    headers: FeaturesModel.delete_a_featureHeaders,
    response: {
      200: FeaturesModel.delete_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'Delete a feature',
      description:
        'Deletes a feature. Any entitlements and subscription entitlements defined for the feature are also removed. This action is not permissible when the `status`\nof the feature is `active`\n.\n',
      operationId: 'delete_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/features/:feature-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.retrieve_a_featureParams,
    headers: FeaturesModel.retrieve_a_featureHeaders,
    response: {
      200: FeaturesModel.retrieve_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'Retrieve a feature',
      description: 'Retrieve a specific feature using its ID.\n',
      operationId: 'retrieve_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/features/:feature-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.update_a_featureParams,
    headers: FeaturesModel.update_a_featureHeaders,
    body: FeaturesModel.update_a_featureBody,
    response: {
      200: FeaturesModel.update_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'Update a feature',
      description:
        'Updates a specific feature.  \n**Note**\n\nThe list of objects `levels[]` provided as part of this operation fully replaces the existing list of objects [levels[]](/docs/api/features/feature-object#levels) of the feature.\n\n### Considerations when modifying `levels`\n\nThis section describes validations that are performed by Chargebee when modifying the `levels` list of objects for the feature, using this operation.\n\n#### Adding `levels`\n\nAdding a new object to the `levels[]` list is allowed if and only if the feature [type](/docs/api/features/feature-object#type) is `quantity` or `custom`\n\n#### Removing `levels`\n\nRemoving an existing object in the `levels[]` list is not allowed if the `value` for that object is currently mapped to one or more [item_entitlement](/docs/api/item_entitlements)s or [subscription_entitlement](/docs/api/subscription_entitlements)s.\n\n#### Reordering `levels`\n\n**Note**\n\nThe validation described in this section is only applicable for features of `type` `custom`\n\nIf any of `levels[].value` are currently mapped to `item_entitlement`s or `subscription_entitlement`s, then the relative order of the corresponding `levels[].level` must be preserved when invoking this operation.\n\nFor example, consider that the `levels[]` list is currently in the state shown below. (For brevity, only the `value` and `level` key are shown here and the JSONs have been compacted.)\n\n```js\n\n{\n    "levels":[{\n        "value":"email-basic",\n        "level":0\n    },{\n        "value":"email-rise",\n        "level":1\n    },{\n        "value":"email-advanced",\n        "level":2\n    },{\n        "value":"email-pro",\n        "level":3\n    },{\n        "value":"email-scale",\n        "level":4\n    }]\n}\n\n```\n\nNow consider that `email-rise`, `email-advanced`, and `email-pro` have already been mapped to `item_entitlement`s or `subscription_entitlement`s. As seen in the above object, the relative order of `levels[].level` is such that `email-rise` \\< `email-advanced` \\< `email-pro`.\n\nInvoking this API to change `levels[]` to the state below is allowed since the relative order of `level` corresponding to `email-rise`, `email-advanced`, and `email-pro` has been preserved.\n\n```js\n\n{\n    "levels":[{\n        "value":"email-basic",\n        "level":0\n    },{\n        "value":"email-rise",\n        "level":1\n    },{\n        "value":"email-scale",\n        "level":2\n    },{\n        "value":"email-advanced",\n        "level":3\n    },{\n        "value":"email-pro",\n        "level":4\n    }]\n}\n\n```\n\nHowever, changing `levels[]` to the state shown below is not permissible because the `level` of `email-advanced` is provided as greater than the `level` of `email-pro`, thereby disrupting the original order.\n\n```js\n\n{\n    "levels":[{\n        "value":"email-basic",\n        "level":0\n    },{\n        "value":"email-rise",\n        "level":1\n    },{\n        "value":"email-pro",\n        "level":2\n    },{\n        "value":"email-advanced",\n        "level":3\n    },{\n        "value":"email-scale",\n        "level":4\n    }]\n}\n\n```\n\n',
      operationId: 'update_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/features/:feature-id/archive_command', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.archive_a_featureParams,
    headers: FeaturesModel.archive_a_featureHeaders,
    response: {
      200: FeaturesModel.archive_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'Archive a feature',
      description:
        'Archives an `active` feature so that no **new** [entitlements](/docs/api/entitlements) or [subscription entitlements](/docs/api/subscription_entitlements) can be created towards the feature. Any pre-existing item or subscription entitlements from the time that the feature was `active` remain effective. This operation changes the [status](/docs/api/features/feature-object#status) of the feature to `archived`.  \n\n### Prerequisites \\& Constraints\n\n* Only a feature in `active` status can be archived.\n* Calling this endpoint on a feature that is already `archived` returns it unchanged.\n* A `draft` feature cannot be archived.\n',
      operationId: 'archive_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/features/:feature-id/activate_command', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.activate_a_featureParams,
    headers: FeaturesModel.activate_a_featureHeaders,
    response: {
      200: FeaturesModel.activate_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'Activate a feature',
      description:
        'Activates a `draft` feature so that any [entitlements](/docs/api/entitlements) or [subscription entitlements](/docs/api/subscription_entitlements) defined towards it take effect immediately. This operation changes the [status](/docs/api/features/feature-object#status) of the feature to `active`.  \n\n### Prerequisites \\& Constraints\n\n* Only a feature in `draft` status can be activated.\n* Calling this endpoint on a feature that is already `active` returns it unchanged.\n* An `archived` feature cannot be reactivated using this endpoint. Use [Reactivate a feature](/docs/api/features/reactivate-a-feature) instead.\n',
      operationId: 'activate_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/features/:feature-id/reactivate_command', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.reactivate_a_featureParams,
    headers: FeaturesModel.reactivate_a_featureHeaders,
    response: {
      200: FeaturesModel.reactivate_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'Reactivate a feature',
      description:
        'Reactivates an archived feature so that **new** [entitlements](/docs/api/entitlements) or [subscription entitlements](/docs/api/subscription_entitlements) can be created towards the feature. This operation changes the [status](/docs/api/features/feature-object#status) of the feature to `active`.  \n\n### Prerequisites \\& Constraints\n\n* Only a feature in `archived` status can be reactivated.\n* Calling this endpoint on a feature that is already `active` returns it unchanged.\n* A `draft` feature cannot be reactivated using this endpoint. Use [Activate a feature](/docs/api/features/activate-a-feature) instead.\n',
      operationId: 'reactivate_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/features/:feature-id/item_entitlements', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.list_item_entitlements_for_a_featureParams,
    query: FeaturesModel.list_item_entitlements_for_a_featureQuery,
    headers: FeaturesModel.list_item_entitlements_for_a_featureHeaders,
    response: {
      200: FeaturesModel.list_item_entitlements_for_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'List item entitlements for a feature',
      description:
        '**Deprecated**\nThis operation is deprecated and no longer maintained. Migrate your integration to [List entitlements](/docs/api/entitlements/list-all-entitlements).\n\nRetrieves a list of all the `item_entitlement`\ns for the `feature`\nspecified.\n',
      operationId: 'list_item_entitlements_for_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/features/:feature-id/item_entitlements', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.upsert_or_remove_item_entitlements_for_a_featureParams,
    headers: FeaturesModel.upsert_or_remove_item_entitlements_for_a_featureHeaders,
    body: FeaturesModel.upsert_or_remove_item_entitlements_for_a_featureBody,
    response: {
      200: FeaturesModel.upsert_or_remove_item_entitlements_for_a_featureResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['features'],
      summary: 'Upsert or remove item entitlements for a feature',
      description:
        '**Deprecated**\nThis operation is deprecated and no longer maintained. Migrate your integration to [Manage entitlements](/docs/api/entitlements/upsert-or-remove-entitlements-for-a-feature).  \n**Warning**\nThis operation is not supported when [grandfathering](/docs/api/entitlements) is enabled.\n\nUpserts or removes a set of `item_entitlement`s for an `feature` depending on the `action` specified. The API returns the upserted or deleted `item_entitlements` after successfully completing the operation. The operation returns an error when the first `item_entitlement` fails to be processed. Either all the `item_entitlement`s provided in the request are processed or none.\n',
      operationId: 'upsert_or_remove_item_entitlements_for_a_feature',
      security: [{ BasicAuth: [] }],
    },
  })
