import { t, type UnwrapSchema } from 'elysia'
import {
  KeyResponseSchema,
  NamespaceResponseSchema,
  QueueResponseSchema,
  RuleResponseSchema,
} from '../../components/schemas'

export const AppsModel = {
  getAppsByApp_idKeysParams: t.Object({ app_id: t.String() }),
  getAppsByApp_idKeysResponse200: t.Array(KeyResponseSchema),
  postAppsByApp_idKeysParams: t.Object({ app_id: t.String() }),
  patchAppsByApp_idKeysByKey_idParams: t.Object({ app_id: t.String(), key_id: t.String() }),
  postAppsByApp_idKeysByKey_idRevokeParams: t.Object({ app_id: t.String(), key_id: t.String() }),
  getAppsByApp_idNamespacesParams: t.Object({ app_id: t.String() }),
  getAppsByApp_idNamespacesResponse200: t.Array(NamespaceResponseSchema),
  postAppsByApp_idNamespacesParams: t.Object({ app_id: t.String() }),
  deleteAppsByApp_idNamespacesByNamespace_idParams: t.Object({
    app_id: t.String(),
    namespace_id: t.String(),
  }),
  patchAppsByApp_idNamespacesByNamespace_idParams: t.Object({
    app_id: t.String(),
    namespace_id: t.String(),
  }),
  getAppsByApp_idQueuesParams: t.Object({ app_id: t.String() }),
  getAppsByApp_idQueuesResponse200: t.Array(QueueResponseSchema),
  postAppsByApp_idQueuesParams: t.Object({ app_id: t.String() }),
  deleteAppsByApp_idQueuesByQueue_idParams: t.Object({ app_id: t.String(), queue_id: t.String() }),
  getAppsByApp_idRulesParams: t.Object({ app_id: t.String() }),
  getAppsByApp_idRulesResponse200: t.Array(RuleResponseSchema),
  postAppsByApp_idRulesParams: t.Object({ app_id: t.String() }),
  getAppsByApp_idRulesByRule_idParams: t.Object({ app_id: t.String(), rule_id: t.String() }),
  deleteAppsByApp_idRulesByRule_idParams: t.Object({ app_id: t.String(), rule_id: t.String() }),
  patchAppsByApp_idRulesByRule_idParams: t.Object({ app_id: t.String(), rule_id: t.String() }),
  deleteAppsByApp_idParams: t.Object({ app_id: t.String() }),
  patchAppsByApp_idParams: t.Object({ app_id: t.String() }),
  postAppsByApp_idPkcs12Params: t.Object({ app_id: t.String() }),
  postAppsByApp_idPkcs12Body: t.Form(
    {
      p12File: t.File({ description: "The `.p12` file containing the app's APNs information." }),
      p12Pass: t.String({ description: 'The password for the corresponding `.p12` file.' }),
    },
    { additionalProperties: false },
  ),
} as const

export type AppsModel = { [k in keyof typeof AppsModel]: UnwrapSchema<(typeof AppsModel)[k]> }
