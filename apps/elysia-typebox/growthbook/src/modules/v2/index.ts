import { Elysia } from 'elysia'
import {
  ApiErrorUnscopedRuleDetailsSchema,
  ConfirmationSchema,
  ConfirmationHeldSchema,
  DashboardSchema,
  EventUserSchema,
  ExperimentRuleSchema,
  ExplorationPopulationSchema,
  FeatureBaseRuleSchema,
  FeatureEnvironmentV2Schema,
  FeatureExperimentRuleSchema,
  FeatureForceRuleSchema,
  FeatureRevisionSummarySchema,
  FeatureRevisionV2Schema,
  FeatureRolloutRuleSchema,
  FeatureRuleV2Schema,
  FeatureSafeRolloutRuleSchema,
  FeatureV2Schema,
  FeatureWithRevisionsV2Schema,
  PaginationFieldsSchema,
  SafeRolloutRuleSchema,
  ScheduleRuleSchema,
  TargetingRuleSchema,
  BypassedGatesSchema,
  ConflictsSchema,
  LogSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    ApiErrorUnscopedRuleDetails: ApiErrorUnscopedRuleDetailsSchema,
    Confirmation: ConfirmationSchema,
    ConfirmationHeld: ConfirmationHeldSchema,
    Dashboard: DashboardSchema,
    EventUser: EventUserSchema,
    ExperimentRule: ExperimentRuleSchema,
    ExplorationPopulation: ExplorationPopulationSchema,
    FeatureBaseRule: FeatureBaseRuleSchema,
    FeatureEnvironmentV2: FeatureEnvironmentV2Schema,
    FeatureExperimentRule: FeatureExperimentRuleSchema,
    FeatureForceRule: FeatureForceRuleSchema,
    FeatureRevisionSummary: FeatureRevisionSummarySchema,
    FeatureRevisionV2: FeatureRevisionV2Schema,
    FeatureRolloutRule: FeatureRolloutRuleSchema,
    FeatureRuleV2: FeatureRuleV2Schema,
    FeatureSafeRolloutRule: FeatureSafeRolloutRuleSchema,
    FeatureV2: FeatureV2Schema,
    FeatureWithRevisionsV2: FeatureWithRevisionsV2Schema,
    PaginationFields: PaginationFieldsSchema,
    SafeRolloutRule: SafeRolloutRuleSchema,
    ScheduleRule: ScheduleRuleSchema,
    TargetingRule: TargetingRuleSchema,
    BypassedGates: BypassedGatesSchema,
    Conflicts: ConflictsSchema,
    Log: LogSchema,
  })
  .get('/v2/features', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listFeaturesV2Query,
    response: { 200: V2Model.listFeaturesV2Response200 },
    detail: {
      tags: ['features-v2'],
      summary: 'Get all features',
      description:
        'Returns features with pagination. Rules are returned as a unified top-level array with per-rule environment scope.\n',
      operationId: 'listFeaturesV2',
    },
  })
  .post('/v2/features', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.postFeatureV2Query,
    body: V2Model.postFeatureV2Body,
    response: {
      200: V2Model.postFeatureV2Response200,
      202: 'ConfirmationHeld',
      422: V2Model.postFeatureV2Response422,
    },
    detail: {
      tags: ['features-v2'],
      summary: 'Create a single feature',
      description:
        'Creates a new Feature Flag. The caller needs Create access in its Project, plus Publish access for any environment the Feature Flag starts enabled in — one that starts disabled everywhere needs Create alone. Rules are supplied as a top-level `rules` array; each rule includes `allEnvironments` / `environments` scope fields.\n\n### Naming for human review\n\nThe `id` is the Feature Flag\'s permanent name in the UI and code. Keep it short (`checkout-express-pay`) and put context in `description`. To create it disabled, list every environment in `environments` with `enabled: false`.\n\n### Config-backed features (Config mode)\n\nA JSON feature can be backed by a shared **config** — the config supplies the base JSON value and schema, and the feature\'s *rule* values become override *patches* merged on top (nested objects deep-merge; arrays and scalars replace). The default value is exactly a config with no overrides (see below). Config backing is set exclusively through dedicated fields — never a raw `$extends: ["@config:…"]` inside a value string (that is rejected). `@const:` references inside values still work.\n\n- **Top-level (`baseConfig`):** set `valueType: "json"` and `baseConfig: "<configKey>"` to put the Feature Flag in Config mode. The config must be live. This is the family root and the base the default value patches.\n- **Default value:** unlike rules, the default is exactly a config with no overrides of its own — send `defaultValue: "{}"` to use `baseConfig`. To resolve the default to a *descendant* of `baseConfig` instead, set `defaultValueConfig` to that descendant\'s key (it must be within `baseConfig`\'s family); omit/null to use `baseConfig` directly.\n- **Rules & experiment variations:** each carries its own `config` field naming the family config that value patches (omit/null to patch the base). `value` is the override patch.\n\nExample:\n\n```json\n{\n  "id": "checkout-config",\n  "valueType": "json",\n  "baseConfig": "purchase-flow",\n  "defaultValue": "{}",\n  "rules": [\n    { "type": "force", "config": "purchase-flow-vip", "value": "{\\"maxItems\\": 20}", "allEnvironments": true }\n  ]\n}\n```',
      operationId: 'postFeatureV2',
    },
  })
  .get('/v2/features/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeatureV2Params,
    query: V2Model.getFeatureV2Query,
    response: { 200: V2Model.getFeatureV2Response200 },
    detail: { tags: ['features-v2'], summary: 'Get a single feature', operationId: 'getFeatureV2' },
  })
  .post('/v2/features/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateFeatureV2Params,
    query: V2Model.updateFeatureV2Query,
    body: V2Model.updateFeatureV2Body,
    response: {
      200: V2Model.updateFeatureV2Response200,
      202: 'ConfirmationHeld',
      422: V2Model.updateFeatureV2Response422,
    },
    detail: {
      tags: ['features-v2'],
      summary: 'Partially update a feature',
      description:
        "Updates the Feature Flag and immediately publishes a new revision. The caller needs Edit access in the Feature Flag's Project and Publish access for every affected environment. When approval is required, use the revision endpoints instead, unless the caller can bypass draft approvals.\n\nOther top-level fields are patch-merged: omit a field to leave it unchanged. The `rules` field, when supplied, replaces the entire `rules` array in one operation. To preserve existing rules, fetch the Feature Flag, update the returned `rules` array, and send the complete array back. Safe-rollout rules round-trip through `safeRolloutId`; use `POST /v2/features/:id/revisions/:version/rules` to create new ones.",
      operationId: 'updateFeatureV2',
    },
  })
  .delete('/v2/features/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteFeatureV2Params,
    response: { 200: V2Model.deleteFeatureV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['features-v2'],
      summary: 'Deletes a single feature',
      description:
        'Permanently deletes a Feature Flag and all of its revisions. The caller needs Archive & delete access. Deleting a live Feature Flag also requires Publish access for every environment where it is enabled and the organization setting "REST API always bypasses approval requirements". Otherwise, archive the Feature Flag before deleting it.',
      operationId: 'deleteFeatureV2',
    },
  })
  .post('/v2/features/:id/toggle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.toggleFeatureV2Params,
    body: V2Model.toggleFeatureV2Body,
    response: { 200: V2Model.toggleFeatureV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['features-v2'],
      summary: 'Toggle a feature in one or more environments',
      description:
        'Enables or disables a Feature Flag in one or more environments and immediately publishes the change. The caller needs Publish access for every environment in the request. When approval is required, use a draft revision instead, unless the caller can bypass draft approvals.',
      operationId: 'toggleFeatureV2',
    },
  })
  .post('/v2/features/:id/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.revertFeatureV2Params,
    body: V2Model.revertFeatureV2Body,
    response: { 200: V2Model.revertFeatureV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['features-v2'],
      summary: 'Revert a feature to a specific revision',
      description:
        'Restores a previously published revision and immediately publishes the result as a new revision. The caller needs Revert access for every affected environment. When approval is required, the request is allowed only if the caller holds the `FlagsBypassApprovals` policy, or the organization enables either "REST API always bypasses approval requirements" or "Allow reverts without approval".\n\nIf the restored values no longer match the Feature Flag\'s current value type or JSON schema, or restoring an archived state would archive a flag that live flags or experiments still depend on, the API returns 422 with `warnings`. Send `"ignoreWarnings": true` to acknowledge those warnings and continue.',
      operationId: 'revertFeatureV2',
    },
  })
  .get('/v2/feature-keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getFeatureKeysV2Query,
    response: { 200: V2Model.getFeatureKeysV2Response200 },
    detail: {
      tags: ['features-v2'],
      summary: 'Get list of feature keys',
      operationId: 'getFeatureKeysV2',
    },
  })
  .get('/v2/stale-features', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getFeatureStaleV2Query,
    response: { 200: V2Model.getFeatureStaleV2Response200 },
    detail: {
      tags: ['features-v2'],
      summary: 'Get stale status for one or more features',
      operationId: 'getFeatureStaleV2',
    },
  })
  .get('/v2/feature-revisions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.listRevisionsV2Query,
    response: { 200: V2Model.listRevisionsV2Response200 },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'List revisions across all features',
      description:
        'Returns a paginated list of feature revisions across all features in the organization. Use the `featureId` query parameter to filter to a single feature. Revision `rules` is a flat array with per-rule scope.',
      operationId: 'listRevisionsV2',
    },
  })
  .get('/v2/features/:id/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeatureRevisionsV2Params,
    query: V2Model.getFeatureRevisionsV2Query,
    response: { 200: V2Model.getFeatureRevisionsV2Response200 },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'List revisions for a feature',
      description:
        'Returns a paginated list of revisions for this feature, sorted newest-first. Revision `rules` is a flat array with per-rule scope.',
      operationId: 'getFeatureRevisionsV2',
    },
  })
  .post('/v2/features/:id/revisions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionV2Params,
    query: V2Model.postFeatureRevisionV2Query,
    body: V2Model.postFeatureRevisionV2Body,
    response: { 200: V2Model.postFeatureRevisionV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Create a draft revision',
      description: 'Creates a new draft revision branched from the current live revision.',
      operationId: 'postFeatureRevisionV2',
    },
  })
  .get('/v2/features/:id/revisions/latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeatureRevisionLatestV2Params,
    query: V2Model.getFeatureRevisionLatestV2Query,
    response: { 200: V2Model.getFeatureRevisionLatestV2Response200 },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Get the most recent active draft revision',
      description:
        "Returns the most recently updated active draft revision for the feature. Returns 404 if no matching draft exists. Filter by status, author, or use `mine=true` to scope to the calling user's own drafts.",
      operationId: 'getFeatureRevisionLatestV2',
    },
  })
  .get('/v2/features/:id/revisions/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeatureRevisionV2Params,
    response: { 200: V2Model.getFeatureRevisionV2Response200 },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Get a single feature revision',
      description:
        'Returns the revision at the specified version for this feature. Revision `rules` is a flat array with per-rule environment scope.',
      operationId: 'getFeatureRevisionV2',
    },
  })
  .get('/v2/features/:id/revisions/:version/diff', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeatureRevisionDiffV2Params,
    query: V2Model.getFeatureRevisionDiffV2Query,
    response: { 200: V2Model.getFeatureRevisionDiffV2Response200 },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Diff a revision against another revision',
      description:
        "Returns a schema-keyed JSON diff between this revision and a baseline. The same shapes the in-app review surface produces under `Copy as → Minimal JSON` / `Full JSON`: `minimal` lists only what changed (with id-keyed arrays bucketed into added/removed/modified items and reorder detection), while `full` returns the complete before/after content of the revision. Lifecycle fields (version, status, comment, date, createdBy, publishedBy) are excluded from the diff body and echoed via `from` / `to` instead. Defaults to diffing against the revision's own `baseVersion`; pass `?base=live` to diff against the current live revision, or `?base=<version>` for an arbitrary historical one.",
      operationId: 'getFeatureRevisionDiffV2',
    },
  })
  .put('/v2/features/:id/revisions/:version/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putFeatureRevisionMetadataV2Params,
    body: V2Model.putFeatureRevisionMetadataV2Body,
    response: { 200: V2Model.putFeatureRevisionMetadataV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Update revision metadata',
      operationId: 'putFeatureRevisionMetadataV2',
    },
  })
  .put('/v2/features/:id/revisions/:version/default-value', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putFeatureRevisionDefaultValueV2Params,
    query: V2Model.putFeatureRevisionDefaultValueV2Query,
    body: V2Model.putFeatureRevisionDefaultValueV2Body,
    response: { 200: V2Model.putFeatureRevisionDefaultValueV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Set the default value in a draft revision',
      operationId: 'putFeatureRevisionDefaultValueV2',
    },
  })
  .put('/v2/features/:id/revisions/:version/prerequisites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putFeatureRevisionPrerequisitesV2Params,
    body: V2Model.putFeatureRevisionPrerequisitesV2Body,
    response: {
      200: V2Model.putFeatureRevisionPrerequisitesV2Response200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Set feature-level prerequisites in a draft revision',
      description:
        "Sets the feature-level prerequisites for this revision. Each prerequisite must be a boolean feature flag; the gate is always 'prerequisite flag is on'. The condition is applied automatically — only the flag ID is required.",
      operationId: 'putFeatureRevisionPrerequisitesV2',
    },
  })
  .put('/v2/features/:id/revisions/:version/holdout', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putFeatureRevisionHoldoutV2Params,
    body: V2Model.putFeatureRevisionHoldoutV2Body,
    response: { 200: V2Model.putFeatureRevisionHoldoutV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Set holdout in a draft revision',
      operationId: 'putFeatureRevisionHoldoutV2',
    },
  })
  .put('/v2/features/:id/revisions/:version/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putFeatureRevisionArchiveV2Params,
    body: V2Model.putFeatureRevisionArchiveV2Body,
    response: { 200: V2Model.putFeatureRevisionArchiveV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Set archived state in a draft revision',
      operationId: 'putFeatureRevisionArchiveV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/toggle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionToggleV2Params,
    body: V2Model.postFeatureRevisionToggleV2Body,
    response: { 200: V2Model.postFeatureRevisionToggleV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Toggle an environment on/off in a draft revision',
      operationId: 'postFeatureRevisionToggleV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/rules', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionRuleAddV2Params,
    query: V2Model.postFeatureRevisionRuleAddV2Query,
    body: V2Model.postFeatureRevisionRuleAddV2Body,
    response: {
      200: V2Model.postFeatureRevisionRuleAddV2Response200,
      202: 'ConfirmationHeld',
      422: V2Model.postFeatureRevisionRuleAddV2Response422,
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Add a rule to a draft revision',
      description:
        'Appends a new rule to the revision\'s rule list. Supply `allEnvironments: true` on the rule to target all environments, or `environments: [...]` to scope to specific ones.\n\n**Scheduling:** For `force` and `rollout` rules, attach a schedule via `rampSchedule` (multi-step ramp) or `schedule` (simple start/end window) — these create standalone ramp actions and set `pendingRamp: "create"` on the rule. For `experiment-ref` and `safe-rollout` rules, only `schedule` is supported and is stored as legacy schedule fields on the rule itself (`rampSchedule` is not available for these rule types).',
      operationId: 'postFeatureRevisionRuleAddV2',
    },
  })
  .put('/v2/features/:id/revisions/:version/rules/:ruleId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putFeatureRevisionRuleV2Params,
    query: V2Model.putFeatureRevisionRuleV2Query,
    body: V2Model.putFeatureRevisionRuleV2Body,
    response: {
      200: V2Model.putFeatureRevisionRuleV2Response200,
      202: 'ConfirmationHeld',
      422: V2Model.putFeatureRevisionRuleV2Response422,
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Update a rule in a draft revision',
      description:
        'Patches fields on an existing rule (identified by `ruleId`). The rule `type` cannot be changed. Scope can be updated via `allEnvironments` / `environments` patch fields.\n\n**Scheduling:** For `force` and `rollout` rules, update the schedule via `rampSchedule` (multi-step ramp) or `schedule` (simple start/end window) — these manage standalone ramp actions and set `pendingRamp: "create"` on the rule. For `experiment-ref` and `safe-rollout` rules, only `schedule` is supported and updates legacy schedule fields on the rule itself (`rampSchedule` is not available for these rule types).',
      operationId: 'putFeatureRevisionRuleV2',
    },
  })
  .delete('/v2/features/:id/revisions/:version/rules/:ruleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteFeatureRevisionRuleV2Params,
    body: V2Model.deleteFeatureRevisionRuleV2Body,
    response: { 200: V2Model.deleteFeatureRevisionRuleV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Delete a rule from a draft revision',
      description:
        'Removes the rule from the revision. Any pending ramp actions for this rule are also cleared.',
      operationId: 'deleteFeatureRevisionRuleV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/rules/reorder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionRulesReorderV2Params,
    body: V2Model.postFeatureRevisionRulesReorderV2Body,
    response: {
      200: V2Model.postFeatureRevisionRulesReorderV2Response200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Reorder rules in the revision',
      description:
        'Replaces the flat global rule order. `ruleIds` must contain **exactly** the set of all existing rule IDs in the revision — no additions, omissions, or duplicates.',
      operationId: 'postFeatureRevisionRulesReorderV2',
    },
  })
  .put(
    '/v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.putFeatureRevisionRuleRampScheduleV2Params,
      body: V2Model.putFeatureRevisionRuleRampScheduleV2Body,
      response: {
        200: V2Model.putFeatureRevisionRuleRampScheduleV2Response200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['feature-revisions-v2'],
        summary: 'Set ramp schedule for a rule',
        description:
          'Queues a revision-controlled ramp action for this rule. If the rule already has a live ramp schedule, this stores an `update` action applied on publish; otherwise it stores a `create` action. No live schedule config changes are applied immediately by this endpoint.\n\nYou can build the ramp from a template (`templateId`) and set the rollback anchor (`startState`) in the same request — e.g. pull in a template and pass `startState: { "coverage": 0 }` so a rollback returns the rule to 0%.',
        operationId: 'putFeatureRevisionRuleRampScheduleV2',
      },
    },
  )
  .delete(
    '/v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.deleteFeatureRevisionRuleRampScheduleV2Params,
      body: V2Model.deleteFeatureRevisionRuleRampScheduleV2Body,
      response: {
        200: V2Model.deleteFeatureRevisionRuleRampScheduleV2Response200,
        202: 'ConfirmationHeld',
      },
      detail: {
        tags: ['feature-revisions-v2'],
        summary: 'Remove ramp schedule from a rule',
        description:
          'Clears any pending ramp action for this rule. If a live ramp schedule exists, queues a detach that removes it on publish — the rule will show `pendingRamp: "detach"`. If only a pending create exists, it is removed and `pendingRamp` is cleared.',
        operationId: 'deleteFeatureRevisionRuleRampScheduleV2',
      },
    },
  )
  .post('/v2/features/:id/revisions/:version/request-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionRequestReviewV2Params,
    body: V2Model.postFeatureRevisionRequestReviewV2Body,
    response: {
      200: V2Model.postFeatureRevisionRequestReviewV2Response200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Request review for a draft revision',
      description:
        "Moves the draft into the `pending-review` state and notifies reviewers.\n\nSet `autoPublishOnApproval` to `true` to publish the revision automatically the moment it is approved (GitHub auto-merge model). This requires the org to have auto-publish-on-approval enabled for the feature and the caller to have publish permission; the auto-publish then executes with the caller's authority.\n\nSet `scheduledPublishAt` to a future ISO date-time to defer the auto-publish until that date (it still also requires approval when review is required). Use `scheduledPublishLockEdits` to freeze edits to this draft while the schedule is pending, and `scheduledPublishLockOthers` to block publishing other drafts of this feature in the meantime.\n\nNeither can be set on a draft whose rules would take a draft experiment live, since an automatic publish doesn't start the experiment. Schedule the experiment's start instead; starting it publishes the draft.",
      operationId: 'postFeatureRevisionRequestReviewV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/schedule-publish', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionSchedulePublishV2Params,
    body: V2Model.postFeatureRevisionSchedulePublishV2Body,
    response: {
      200: V2Model.postFeatureRevisionSchedulePublishV2Response200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Schedule (or cancel) a deferred publish for a draft revision',
      description:
        "Schedules the draft to publish on or after `scheduledPublishAt`. When approval is required, publishing waits until the draft is also approved. Send `scheduledPublishAt: null` to cancel the schedule.\n\nSet `lockEdits` to prevent content changes while the schedule is pending; rebasing remains allowed. Set `lockOthers` to prevent other drafts of this Feature Flag from being published until this schedule runs or is canceled. The caller needs Publish access, and that access is checked again when the schedule runs. A caller with Bypass draft approvals access can schedule an unapproved draft by sending `bypassApproval: true`. That schedule must be canceled and recreated before it can be changed, and a later edit that would reset an approval also drops the bypass.\n\nA draft whose rules would take a draft experiment live can't be scheduled, since a scheduled publish doesn't start the experiment. Schedule the experiment's start instead; starting it publishes the draft.",
      operationId: 'postFeatureRevisionSchedulePublishV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/submit-review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionSubmitReviewV2Params,
    body: V2Model.postFeatureRevisionSubmitReviewV2Body,
    response: {
      200: V2Model.postFeatureRevisionSubmitReviewV2Response200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Submit a review on a draft revision',
      description:
        'Submits an `approve`, `request-changes`, or `comment` review on the draft. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. Contributors cannot approve their own drafts when `blockSelfApproval` is enabled.\n\nWhen `action` is `approve` and the revision has `autoPublishOnApproval` enabled, the revision is automatically published after approval. The response includes `autoPublished: true` when this happens. Pass `skipAutoPublish: true` to approve without triggering auto-publish.',
      operationId: 'postFeatureRevisionSubmitReviewV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/recall-review', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionRecallReviewV2Params,
    response: {
      200: V2Model.postFeatureRevisionRecallReviewV2Response200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Recall a review request (revert to draft)',
      description:
        'Retracts the review request, returning the revision from `pending-review`, `changes-requested`, or `approved` back to `draft`. Allowed for any user with draft-management permission on the feature (the same permission required to request review), not only the original requester. Existing review log entries are preserved as audit history but any in-flight reviewer verdicts (Approved / Requested Changes) submitted during this review cycle no longer count — submitting a fresh `request-review` starts a new cycle.',
      operationId: 'postFeatureRevisionRecallReviewV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/undo-review', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionUndoReviewV2Params,
    response: { 200: V2Model.postFeatureRevisionUndoReviewV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: "Undo a reviewer's own review verdict",
      description:
        'Reviewer retracts their own verdict. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. The revision status rewinds to the state implied by the remaining active verdicts from other reviewers: any outstanding `Requested Changes` → `changes-requested`, else any outstanding `Approved` → `approved`, else `pending-review`. Existing review comments are preserved. If the retraction resolves the revision to `approved` and auto-publish-on-approval is armed, the revision is published.',
      operationId: 'postFeatureRevisionUndoReviewV2',
    },
  })
  .get('/v2/features/:id/revisions/:version/log', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeatureRevisionLogV2Params,
    response: { 200: V2Model.getFeatureRevisionLogV2Response200 },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'List the activity log for a revision',
      description:
        'Returns every log entry for the revision — content edits (rules, default value, rebases), review lifecycle events (review requested, approved, changes requested, recalled, undone), comments, and other audit events — sorted oldest-first.',
      operationId: 'getFeatureRevisionLogV2',
    },
  })
  .put('/v2/features/:id/revisions/:version/log/:logId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.putFeatureRevisionLogCommentV2Params,
    body: V2Model.putFeatureRevisionLogCommentV2Body,
    response: { 200: V2Model.putFeatureRevisionLogCommentV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Edit the comment text of an owned log entry',
      description:
        "Author of a `Comment`, `Approved`, or `Requested Changes` log entry can rewrite its comment text. The entry's action and other audit-trail metadata remain immutable; this only mutates `value.comment`. Other audit events (e.g. `Review Requested`, system events) are not editable.",
      operationId: 'putFeatureRevisionLogCommentV2',
    },
  })
  .delete('/v2/features/:id/revisions/:version/log/:logId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteFeatureRevisionLogEntryV2Params,
    response: { 200: V2Model.deleteFeatureRevisionLogEntryV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Delete an owned revision Comment entry',
      description:
        'Author of a `Comment` log entry can delete it. Verdict entries (Approved, Requested Changes, Review Requested) and other audit-trail events are immutable. To retract a verdict use `/undo-review`; to retract a review request use `/recall-review`.',
      operationId: 'deleteFeatureRevisionLogEntryV2',
    },
  })
  .get('/v2/features/:id/revisions/:version/merge-status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFeatureRevisionMergeStatusV2Params,
    response: { 200: V2Model.getFeatureRevisionMergeStatusV2Response200 },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Get merge status for a draft revision',
      description:
        'Runs the three-way merge between the draft and the current live version without applying it. Conflicts are granular: each conflicting field gets its own key, and rules conflict individually (`rules.<ruleId>`, plus `rules.order` for competing reorders). Pass the returned `liveVersion` as `expectedLiveVersion` when rebasing. Also reports `rebaseRequired` so callers can detect ahead of time whether the publish endpoint will block until the draft is rebased.',
      operationId: 'getFeatureRevisionMergeStatusV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/rebase/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionRebasePreviewV2Params,
    body: V2Model.postFeatureRevisionRebasePreviewV2Body,
    response: {
      200: V2Model.postFeatureRevisionRebasePreviewV2Response200,
      202: 'ConfirmationHeld',
    },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Preview a rebase without applying it',
      description:
        'Dry-run of the rebase: runs the same three-way merge with the supplied `conflictResolutions` and returns every conflict (resolved and unresolved) plus the merged result once all are resolved — without modifying the draft. Use it to iterate on resolutions before committing them via the rebase endpoint.',
      operationId: 'postFeatureRevisionRebasePreviewV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/rebase', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionRebaseV2Params,
    body: V2Model.postFeatureRevisionRebaseV2Body,
    response: { 200: V2Model.postFeatureRevisionRebaseV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Rebase a draft revision onto the current live version',
      description:
        "Updates the draft's base revision to match the currently-live revision, applying the draft's changes on top. Supply `conflictResolutions` to resolve conflicting items individually — including per-rule (`rules.<ruleId>`) and rule-order (`rules.order`) conflicts. Supply `expectedLiveVersion` and/or `expectedDraftDateUpdated` (both returned by merge-status and rebase preview) to fail fast with `409` if either side changes between conflict review and submission. Unresolved conflicts also respond with `409`.",
      operationId: 'postFeatureRevisionRebaseV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/publish', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionPublishV2Params,
    query: V2Model.postFeatureRevisionPublishV2Query,
    body: V2Model.postFeatureRevisionPublishV2Body,
    response: { 200: V2Model.postFeatureRevisionPublishV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Publish a draft revision',
      description:
        'Publishes the draft and makes its changes live. The caller needs Publish access for every affected environment. When approval is required, the draft must be approved unless the caller has Bypass draft approvals access. If the organization requires rebasing, an out-of-date draft must be rebased first; an authorized caller can instead send `ignoreWarnings: true` to force-publish it. Any pending ramp actions in `pendingRamp` are applied as part of the same operation. A 422 response lists every blocking gate and the available resolution.',
      operationId: 'postFeatureRevisionPublishV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/discard', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionDiscardV2Params,
    response: { 200: V2Model.postFeatureRevisionDiscardV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Discard a draft revision',
      operationId: 'postFeatureRevisionDiscardV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/reopen', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionReopenV2Params,
    response: { 200: V2Model.postFeatureRevisionReopenV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Reopen a discarded revision as a draft',
      description:
        'Returns a `discarded` revision to `draft` status so it can be edited, reviewed, and published. Prior review state is not restored — the draft must go back through review if approvals are required.',
      operationId: 'postFeatureRevisionReopenV2',
    },
  })
  .post('/v2/features/:id/revisions/:version/revert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postFeatureRevisionRevertV2Params,
    body: V2Model.postFeatureRevisionRevertV2Body,
    response: { 200: V2Model.postFeatureRevisionRevertV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['feature-revisions-v2'],
      summary: 'Revert the feature to a prior revision',
      operationId: 'postFeatureRevisionRevertV2',
    },
  })
  .post('/v2/dashboards', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.createDashboardV2Body,
    response: { 200: V2Model.createDashboardV2Response200, 202: 'ConfirmationHeld' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Create a single dashboard',
      operationId: 'createDashboardV2',
    },
  })
