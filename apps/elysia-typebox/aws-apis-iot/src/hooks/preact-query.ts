import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAcceptCertificateTransferKey() {
  return ['accept-certificate-transfer'] as const
}

export function getActiveViolationsKey() {
  return ['active-violations'] as const
}

export function getAttachedPoliciesKey() {
  return ['attached-policies'] as const
}

export function getAuditKey() {
  return ['audit'] as const
}

export function getAuthorizerKey() {
  return ['authorizer'] as const
}

export function getAuthorizersKey() {
  return ['authorizers'] as const
}

export function getBehaviorModelTrainingKey() {
  return ['behavior-model-training'] as const
}

export function getBillingGroupsKey() {
  return ['billing-groups'] as const
}

export function getCacertificateKey() {
  return ['cacertificate'] as const
}

export function getCacertificatesKey() {
  return ['cacertificates'] as const
}

export function getCancelCertificateTransferKey() {
  return ['cancel-certificate-transfer'] as const
}

export function getCertificateKey() {
  return ['certificate'] as const
}

export function getCertificatesKey() {
  return ['certificates'] as const
}

export function getCertificatesByCaKey() {
  return ['certificates-by-ca'] as const
}

export function getCertificatesOutGoingKey() {
  return ['certificates-out-going'] as const
}

export function getConfirmdestinationKey() {
  return ['confirmdestination'] as const
}

export function getCustomMetricKey() {
  return ['custom-metric'] as const
}

export function getCustomMetricsKey() {
  return ['custom-metrics'] as const
}

export function getDefaultAuthorizerKey() {
  return ['default-authorizer'] as const
}

export function getDestinationsKey() {
  return ['destinations'] as const
}

export function getDetectKey() {
  return ['detect'] as const
}

export function getDimensionsKey() {
  return ['dimensions'] as const
}

export function getDomainConfigurationsKey() {
  return ['domainConfigurations'] as const
}

export function getDynamicThingGroupsKey() {
  return ['dynamic-thing-groups'] as const
}

export function getEffectivePoliciesKey() {
  return ['effective-policies'] as const
}

export function getEndpointKey() {
  return ['endpoint'] as const
}

export function getEventConfigurationsKey() {
  return ['event-configurations'] as const
}

export function getFleetMetricKey() {
  return ['fleet-metric'] as const
}

export function getFleetMetricsKey() {
  return ['fleet-metrics'] as const
}

export function getIndexingKey() {
  return ['indexing'] as const
}

export function getIndicesKey() {
  return ['indices'] as const
}

export function getJobTemplatesKey() {
  return ['job-templates'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getKeysAndCertificateKey() {
  return ['keys-and-certificate'] as const
}

export function getLoggingOptionsKey() {
  return ['loggingOptions'] as const
}

export function getManagedJobTemplatesKey() {
  return ['managed-job-templates'] as const
}

export function getMetricValuesThingNameMetricNameStartTimeEndTimeKey() {
  return ['metric-values#thingName&metricName&startTime&endTime'] as const
}

export function getMitigationactionsKey() {
  return ['mitigationactions'] as const
}

export function getOtaUpdatesKey() {
  return ['otaUpdates'] as const
}

export function getPoliciesKey() {
  return ['policies'] as const
}

export function getPolicyPrincipalsXAmznIotPolicyKey() {
  return ['policy-principals#x-amzn-iot-policy'] as const
}

export function getPolicyTargetsKey() {
  return ['policy-targets'] as const
}

export function getPrincipalPoliciesXAmznIotPrincipalKey() {
  return ['principal-policies#x-amzn-iot-principal'] as const
}

export function getPrincipalsKey() {
  return ['principals'] as const
}

export function getProvisioningTemplatesKey() {
  return ['provisioning-templates'] as const
}

export function getRegistrationcodeKey() {
  return ['registrationcode'] as const
}

export function getRejectCertificateTransferKey() {
  return ['reject-certificate-transfer'] as const
}

export function getRoleAliasesKey() {
  return ['role-aliases'] as const
}

export function getRulesKey() {
  return ['rules'] as const
}

export function getSecurityProfileBehaviorsKey() {
  return ['security-profile-behaviors'] as const
}

export function getSecurityProfilesKey() {
  return ['security-profiles'] as const
}

export function getSecurityProfilesForTargetSecurityProfileTargetArnKey() {
  return ['security-profiles-for-target#securityProfileTargetArn'] as const
}

export function getStreamsKey() {
  return ['streams'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTagsResourceArnKey() {
  return ['tags#resourceArn'] as const
}

export function getTargetPoliciesKey() {
  return ['target-policies'] as const
}

export function getTestAuthorizationKey() {
  return ['test-authorization'] as const
}

export function getThingGroupsKey() {
  return ['thing-groups'] as const
}

export function getThingRegistrationTasksKey() {
  return ['thing-registration-tasks'] as const
}

export function getThingTypesKey() {
  return ['thing-types'] as const
}

export function getThingsKey() {
  return ['things'] as const
}

export function getUntagKey() {
  return ['untag'] as const
}

export function getV2LoggingLevelKey() {
  return ['v2LoggingLevel'] as const
}

export function getV2LoggingLevelTargetTypeTargetNameKey() {
  return ['v2LoggingLevel#targetType&targetName'] as const
}

export function getV2LoggingOptionsKey() {
  return ['v2LoggingOptions'] as const
}

export function getViolationEventsStartTimeEndTimeKey() {
  return ['violation-events#startTime&endTime'] as const
}

export function getViolationsKey() {
  return ['violations'] as const
}

export function getPatchAcceptCertificateTransferCertificateIdMutationKey() {
  return [
    'accept-certificate-transfer',
    '/accept-certificate-transfer/{certificateId}',
    'PATCH',
  ] as const
}

export function getPatchAcceptCertificateTransferCertificateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['accept-certificate-transfer']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAcceptCertificateTransferCertificateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['accept-certificate-transfer'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchAcceptCertificateTransferCertificateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['accept-certificate-transfer']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['accept-certificate-transfer']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAcceptCertificateTransferCertificateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBillingGroupsAddThingToBillingGroupMutationKey() {
  return ['billing-groups', '/billing-groups/addThingToBillingGroup', 'PUT'] as const
}

export function getPutBillingGroupsAddThingToBillingGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>[0]
      options?: Parameters<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBillingGroupsAddThingToBillingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['billing-groups'].addThingToBillingGroup.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutBillingGroupsAddThingToBillingGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>[0]
          options?: Parameters<
            (typeof client)['billing-groups']['addThingToBillingGroup']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBillingGroupsAddThingToBillingGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutThingGroupsAddThingToThingGroupMutationKey() {
  return ['thing-groups', '/thing-groups/addThingToThingGroup', 'PUT'] as const
}

export function getPutThingGroupsAddThingToThingGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-groups']['addThingToThingGroup']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-groups']['addThingToThingGroup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[0]
      options?: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutThingGroupsAddThingToThingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-groups'].addThingToThingGroup.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutThingGroupsAddThingToThingGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-groups']['addThingToThingGroup']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-groups']['addThingToThingGroup']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[0]
          options?: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutThingGroupsAddThingToThingGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobsJobIdTargetsMutationKey() {
  return ['jobs', '/jobs/{jobId}/targets', 'POST'] as const
}

export function getPostJobsJobIdTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsJobIdTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).targets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsJobIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['targets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobsJobIdTargetsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutTargetPoliciesPolicyNameMutationKey() {
  return ['target-policies', '/target-policies/{policyName}', 'PUT'] as const
}

export function getPutTargetPoliciesPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['target-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTargetPoliciesPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['target-policies'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTargetPoliciesPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['target-policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTargetPoliciesPolicyNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTargetPoliciesPolicyNameMutationKey() {
  return ['target-policies', '/target-policies/{policyName}', 'POST'] as const
}

export function getPostTargetPoliciesPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['target-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTargetPoliciesPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['target-policies'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTargetPoliciesPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['target-policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTargetPoliciesPolicyNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnMutationKey() {
  return [
    'security-profiles',
    '/security-profiles/{securityProfileName}/targets#securityProfileTargetArn',
    'PUT',
  ] as const
}

export function getPutSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['security-profiles']>['targets#securityProfileTargetArn']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['security-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['security-profiles']
          >['targets#securityProfileTargetArn']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['security-profiles']>['targets#securityProfileTargetArn']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['security-profiles']>['targets#securityProfileTargetArn']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profiles'](params)[
        'targets#securityProfileTargetArn'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['security-profiles']>['targets#securityProfileTargetArn']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['security-profiles']
              >['targets#securityProfileTargetArn']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client)['security-profiles']
            >['targets#securityProfileTargetArn']['put']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client)['security-profiles']
            >['targets#securityProfileTargetArn']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnMutationKey() {
  return [
    'security-profiles',
    '/security-profiles/{securityProfileName}/targets#securityProfileTargetArn',
    'DELETE',
  ] as const
}

export function getDeleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['security-profiles']
        >['targets#securityProfileTargetArn']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['security-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['security-profiles']
          >['targets#securityProfileTargetArn']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client)['security-profiles']
        >['targets#securityProfileTargetArn']['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client)['security-profiles']
        >['targets#securityProfileTargetArn']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profiles'](params)[
        'targets#securityProfileTargetArn'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['security-profiles']
        >['targets#securityProfileTargetArn']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['security-profiles']
              >['targets#securityProfileTargetArn']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client)['security-profiles']
            >['targets#securityProfileTargetArn']['delete']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client)['security-profiles']
            >['targets#securityProfileTargetArn']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutThingsThingNamePrincipalsXAmznPrincipalMutationKey() {
  return ['things', '/things/{thingName}/principals#x-amzn-principal', 'PUT'] as const
}

export function getPutThingsThingNamePrincipalsXAmznPrincipalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.things>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>[0]
      options: Parameters<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutThingsThingNamePrincipalsXAmznPrincipalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .things(params)
        ['principals#x-amzn-principal'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutThingsThingNamePrincipalsXAmznPrincipal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.things>['principals#x-amzn-principal']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.things>['principals#x-amzn-principal']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutThingsThingNamePrincipalsXAmznPrincipalMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteThingsThingNamePrincipalsXAmznPrincipalMutationKey() {
  return ['things', '/things/{thingName}/principals#x-amzn-principal', 'DELETE'] as const
}

export function getDeleteThingsThingNamePrincipalsXAmznPrincipalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.things>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteThingsThingNamePrincipalsXAmznPrincipalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .things(params)
        ['principals#x-amzn-principal'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteThingsThingNamePrincipalsXAmznPrincipal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteThingsThingNamePrincipalsXAmznPrincipalMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAuditMitigationactionsTasksTaskIdCancelMutationKey() {
  return ['audit', '/audit/mitigationactions/tasks/{taskId}/cancel', 'PUT'] as const
}

export function getPutAuditMitigationactionsTasksTaskIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audit.mitigationactions.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuditMitigationactionsTasksTaskIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.mitigationactions
        .tasks(params)
        .cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuditMitigationactionsTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuditMitigationactionsTasksTaskIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAuditTasksTaskIdCancelMutationKey() {
  return ['audit', '/audit/tasks/{taskId}/cancel', 'PUT'] as const
}

export function getPutAuditTasksTaskIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audit.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuditTasksTaskIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.tasks(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuditTasksTaskIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audit.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuditTasksTaskIdCancelMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCancelCertificateTransferCertificateIdMutationKey() {
  return [
    'cancel-certificate-transfer',
    '/cancel-certificate-transfer/{certificateId}',
    'PATCH',
  ] as const
}

export function getPatchCancelCertificateTransferCertificateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['cancel-certificate-transfer']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCancelCertificateTransferCertificateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cancel-certificate-transfer'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchCancelCertificateTransferCertificateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['cancel-certificate-transfer']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCancelCertificateTransferCertificateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDetectMitigationactionsTasksTaskIdCancelMutationKey() {
  return ['detect', '/detect/mitigationactions/tasks/{taskId}/cancel', 'PUT'] as const
}

export function getPutDetectMitigationactionsTasksTaskIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detect.mitigationactions.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDetectMitigationactionsTasksTaskIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detect.mitigationactions
        .tasks(params)
        .cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDetectMitigationactionsTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDetectMitigationactionsTasksTaskIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutJobsJobIdCancelMutationKey() {
  return ['jobs', '/jobs/{jobId}/cancel', 'PUT'] as const
}

export function getPutJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobsJobIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutThingsThingNameJobsJobIdCancelMutationKey() {
  return ['things', '/things/{thingName}/jobs/{jobId}/cancel', 'PUT'] as const
}

export function getPutThingsThingNameJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutThingsThingNameJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.things(params).jobs(params2).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutThingsThingNameJobsJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutThingsThingNameJobsJobIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDefaultAuthorizerQueryKey() {
  return ['default-authorizer', '/default-authorizer'] as const
}

export function getDefaultAuthorizerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['default-authorizer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDefaultAuthorizerQueryKey>
  >({
    queryKey: getDefaultAuthorizerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['default-authorizer'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDefaultAuthorizer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDefaultAuthorizerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['default-authorizer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDefaultAuthorizerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDefaultAuthorizer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDefaultAuthorizerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['default-authorizer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDefaultAuthorizerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDefaultAuthorizerMutationKey() {
  return ['default-authorizer', '/default-authorizer', 'POST'] as const
}

export function getPostDefaultAuthorizerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['default-authorizer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['default-authorizer']['post']>[0]
      options?: Parameters<(typeof client)['default-authorizer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDefaultAuthorizerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['default-authorizer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDefaultAuthorizer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['default-authorizer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['default-authorizer']['post']>[0]
          options?: Parameters<(typeof client)['default-authorizer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDefaultAuthorizerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDefaultAuthorizerMutationKey() {
  return ['default-authorizer', '/default-authorizer', 'DELETE'] as const
}

export function getDeleteDefaultAuthorizerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['default-authorizer']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['default-authorizer']['delete']>[0]
      options?: Parameters<(typeof client)['default-authorizer']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDefaultAuthorizerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['default-authorizer'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDefaultAuthorizer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['default-authorizer']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['default-authorizer']['delete']>[0]
          options?: Parameters<(typeof client)['default-authorizer']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDefaultAuthorizerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConfirmdestinationConfirmationTokenQueryKey(
  params: Parameters<typeof client.confirmdestination>[0],
) {
  return ['confirmdestination', '/confirmdestination/{confirmationToken}', params] as const
}

export function getConfirmdestinationConfirmationTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.confirmdestination>[0],
  options?: Parameters<ReturnType<typeof client.confirmdestination>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfirmdestinationConfirmationTokenQueryKey>
  >({
    queryKey: getConfirmdestinationConfirmationTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .confirmdestination(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConfirmdestinationConfirmationToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.confirmdestination>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfirmdestinationConfirmationTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.confirmdestination>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConfirmdestinationConfirmationTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConfirmdestinationConfirmationToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.confirmdestination>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfirmdestinationConfirmationTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.confirmdestination>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConfirmdestinationConfirmationTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuditSuppressionsCreateMutationKey() {
  return ['audit', '/audit/suppressions/create', 'POST'] as const
}

export function getPostAuditSuppressionsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.audit.suppressions.create.post>[0]
      options?: Parameters<typeof client.audit.suppressions.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditSuppressionsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.suppressions.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditSuppressionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.suppressions.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.audit.suppressions.create.post>[0]
          options?: Parameters<typeof client.audit.suppressions.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditSuppressionsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthorizerAuthorizerNameQueryKey(
  params: Parameters<typeof client.authorizer>[0],
) {
  return ['authorizer', '/authorizer/{authorizerName}', params] as const
}

export function getAuthorizerAuthorizerNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: Parameters<ReturnType<typeof client.authorizer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthorizerAuthorizerNameQueryKey>
  >({
    queryKey: getAuthorizerAuthorizerNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .authorizer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthorizerAuthorizerName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizerAuthorizerNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.authorizer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthorizerAuthorizerNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthorizerAuthorizerName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizerAuthorizerNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.authorizer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthorizerAuthorizerNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAuthorizerAuthorizerNameMutationKey() {
  return ['authorizer', '/authorizer/{authorizerName}', 'PUT'] as const
}

export function getPutAuthorizerAuthorizerNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.authorizer>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.authorizer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authorizer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.authorizer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.authorizer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthorizerAuthorizerNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorizer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAuthorizerAuthorizerName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.authorizer>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizer>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.authorizer>['put']>[0]
          options?: Parameters<ReturnType<typeof client.authorizer>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAuthorizerAuthorizerNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthorizerAuthorizerNameMutationKey() {
  return ['authorizer', '/authorizer/{authorizerName}', 'POST'] as const
}

export function getPostAuthorizerAuthorizerNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.authorizer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authorizer>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.authorizer>['post']>[0]
      options?: Parameters<ReturnType<typeof client.authorizer>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizerAuthorizerNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorizer(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizerAuthorizerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizer>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.authorizer>['post']>[0]
          options?: Parameters<ReturnType<typeof client.authorizer>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizerAuthorizerNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthorizerAuthorizerNameMutationKey() {
  return ['authorizer', '/authorizer/{authorizerName}', 'DELETE'] as const
}

export function getDeleteAuthorizerAuthorizerNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.authorizer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authorizer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.authorizer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.authorizer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthorizerAuthorizerNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorizer(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthorizerAuthorizerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizer>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.authorizer>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.authorizer>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthorizerAuthorizerNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingGroupsBillingGroupNameQueryKey(
  params: Parameters<(typeof client)['billing-groups']>[0],
) {
  return ['billing-groups', '/billing-groups/{billingGroupName}', params] as const
}

export function getBillingGroupsBillingGroupNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['billing-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingGroupsBillingGroupNameQueryKey>
  >({
    queryKey: getBillingGroupsBillingGroupNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['billing-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingGroupsBillingGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingGroupsBillingGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['billing-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingGroupsBillingGroupNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingGroupsBillingGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingGroupsBillingGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['billing-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingGroupsBillingGroupNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBillingGroupsBillingGroupNameMutationKey() {
  return ['billing-groups', '/billing-groups/{billingGroupName}', 'POST'] as const
}

export function getPostBillingGroupsBillingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['billing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBillingGroupsBillingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['billing-groups'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBillingGroupsBillingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBillingGroupsBillingGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBillingGroupsBillingGroupNameMutationKey() {
  return ['billing-groups', '/billing-groups/{billingGroupName}', 'DELETE'] as const
}

export function getDeleteBillingGroupsBillingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['billing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBillingGroupsBillingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['billing-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBillingGroupsBillingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBillingGroupsBillingGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBillingGroupsBillingGroupNameMutationKey() {
  return ['billing-groups', '/billing-groups/{billingGroupName}', 'PATCH'] as const
}

export function getPatchBillingGroupsBillingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['billing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBillingGroupsBillingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['billing-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBillingGroupsBillingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBillingGroupsBillingGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCertificatesQueryKey(options?: Parameters<typeof client.certificates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['certificates', '/certificates', keyArgs] as const
}

export function getCertificatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.get>>['error'], null>,
>(options?: Parameters<typeof client.certificates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCertificatesQueryKey>
  >({
    queryKey: getCertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCertificates<
  TData = Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCertificates<
  TData = Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCertificatesMutationKey() {
  return ['certificates', '/certificates', 'POST'] as const
}

export function getPostCertificatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.certificates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.certificates.post>[0]
      options?: Parameters<typeof client.certificates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.certificates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.certificates.post>[0]
          options?: Parameters<typeof client.certificates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCustomMetricMetricNameQueryKey(
  params: Parameters<(typeof client)['custom-metric']>[0],
) {
  return ['custom-metric', '/custom-metric/{metricName}', params] as const
}

export function getCustomMetricMetricNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: Parameters<ReturnType<(typeof client)['custom-metric']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomMetricMetricNameQueryKey>
  >({
    queryKey: getCustomMetricMetricNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['custom-metric'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomMetricMetricName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomMetricMetricNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['custom-metric']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomMetricMetricNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomMetricMetricName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomMetricMetricNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['custom-metric']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomMetricMetricNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCustomMetricMetricNameMutationKey() {
  return ['custom-metric', '/custom-metric/{metricName}', 'POST'] as const
}

export function getPostCustomMetricMetricNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['custom-metric']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomMetricMetricNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-metric'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomMetricMetricNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCustomMetricMetricNameMutationKey() {
  return ['custom-metric', '/custom-metric/{metricName}', 'DELETE'] as const
}

export function getDeleteCustomMetricMetricNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['custom-metric']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCustomMetricMetricNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-metric'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCustomMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCustomMetricMetricNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCustomMetricMetricNameMutationKey() {
  return ['custom-metric', '/custom-metric/{metricName}', 'PATCH'] as const
}

export function getPatchCustomMetricMetricNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['custom-metric']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCustomMetricMetricNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['custom-metric'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCustomMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCustomMetricMetricNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDimensionsNameQueryKey(params: Parameters<typeof client.dimensions>[0]) {
  return ['dimensions', '/dimensions/{name}', params] as const
}

export function getDimensionsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: Parameters<ReturnType<typeof client.dimensions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDimensionsNameQueryKey>
  >({
    queryKey: getDimensionsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dimensions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDimensionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDimensionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dimensions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDimensionsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDimensionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDimensionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dimensions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDimensionsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDimensionsNameMutationKey() {
  return ['dimensions', '/dimensions/{name}', 'POST'] as const
}

export function getPostDimensionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dimensions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dimensions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dimensions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.dimensions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDimensionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dimensions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDimensionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dimensions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dimensions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.dimensions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDimensionsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDimensionsNameMutationKey() {
  return ['dimensions', '/dimensions/{name}', 'DELETE'] as const
}

export function getDeleteDimensionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dimensions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dimensions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dimensions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dimensions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDimensionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dimensions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDimensionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dimensions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dimensions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dimensions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDimensionsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDimensionsNameMutationKey() {
  return ['dimensions', '/dimensions/{name}', 'PATCH'] as const
}

export function getPatchDimensionsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dimensions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dimensions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dimensions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dimensions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDimensionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dimensions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDimensionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dimensions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dimensions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dimensions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDimensionsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainConfigurationsDomainConfigurationNameQueryKey(
  params: Parameters<typeof client.domainConfigurations>[0],
) {
  return [
    'domainConfigurations',
    '/domainConfigurations/{domainConfigurationName}',
    params,
  ] as const
}

export function getDomainConfigurationsDomainConfigurationNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: Parameters<ReturnType<typeof client.domainConfigurations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomainConfigurationsDomainConfigurationNameQueryKey>
  >({
    queryKey: getDomainConfigurationsDomainConfigurationNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domainConfigurations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainConfigurationsDomainConfigurationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainConfigurationsDomainConfigurationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domainConfigurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDomainConfigurationsDomainConfigurationNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomainConfigurationsDomainConfigurationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainConfigurationsDomainConfigurationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domainConfigurations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDomainConfigurationsDomainConfigurationNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDomainConfigurationsDomainConfigurationNameMutationKey() {
  return ['domainConfigurations', '/domainConfigurations/{domainConfigurationName}', 'PUT'] as const
}

export function getPutDomainConfigurationsDomainConfigurationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domainConfigurations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainConfigurationsDomainConfigurationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domainConfigurations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainConfigurationsDomainConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDomainConfigurationsDomainConfigurationNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDomainConfigurationsDomainConfigurationNameMutationKey() {
  return [
    'domainConfigurations',
    '/domainConfigurations/{domainConfigurationName}',
    'POST',
  ] as const
}

export function getPostDomainConfigurationsDomainConfigurationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domainConfigurations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[0]
      options?: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainConfigurationsDomainConfigurationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domainConfigurations(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainConfigurationsDomainConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[0]
          options?: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainConfigurationsDomainConfigurationNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDomainConfigurationsDomainConfigurationNameMutationKey() {
  return [
    'domainConfigurations',
    '/domainConfigurations/{domainConfigurationName}',
    'DELETE',
  ] as const
}

export function getDeleteDomainConfigurationsDomainConfigurationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.domainConfigurations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainConfigurationsDomainConfigurationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domainConfigurations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainConfigurationsDomainConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDomainConfigurationsDomainConfigurationNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDynamicThingGroupsThingGroupNameMutationKey() {
  return ['dynamic-thing-groups', '/dynamic-thing-groups/{thingGroupName}', 'POST'] as const
}

export function getPostDynamicThingGroupsThingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dynamic-thing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDynamicThingGroupsThingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dynamic-thing-groups'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDynamicThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dynamic-thing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDynamicThingGroupsThingGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDynamicThingGroupsThingGroupNameMutationKey() {
  return ['dynamic-thing-groups', '/dynamic-thing-groups/{thingGroupName}', 'DELETE'] as const
}

export function getDeleteDynamicThingGroupsThingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dynamic-thing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDynamicThingGroupsThingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dynamic-thing-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDynamicThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dynamic-thing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDynamicThingGroupsThingGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDynamicThingGroupsThingGroupNameMutationKey() {
  return ['dynamic-thing-groups', '/dynamic-thing-groups/{thingGroupName}', 'PATCH'] as const
}

export function getPatchDynamicThingGroupsThingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['dynamic-thing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDynamicThingGroupsThingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dynamic-thing-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDynamicThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['dynamic-thing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDynamicThingGroupsThingGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFleetMetricMetricNameQueryKey(
  params: Parameters<(typeof client)['fleet-metric']>[0],
) {
  return ['fleet-metric', '/fleet-metric/{metricName}', params] as const
}

export function getFleetMetricMetricNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFleetMetricMetricNameQueryKey>
  >({
    queryKey: getFleetMetricMetricNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['fleet-metric'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFleetMetricMetricName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFleetMetricMetricNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFleetMetricMetricNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFleetMetricMetricName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFleetMetricMetricNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFleetMetricMetricNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutFleetMetricMetricNameMutationKey() {
  return ['fleet-metric', '/fleet-metric/{metricName}', 'PUT'] as const
}

export function getPutFleetMetricMetricNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fleet-metric']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFleetMetricMetricNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fleet-metric'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFleetMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFleetMetricMetricNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFleetMetricMetricNameMutationKey() {
  return ['fleet-metric', '/fleet-metric/{metricName}', 'DELETE'] as const
}

export function getDeleteFleetMetricMetricNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fleet-metric']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFleetMetricMetricNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fleet-metric'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFleetMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFleetMetricMetricNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFleetMetricMetricNameMutationKey() {
  return ['fleet-metric', '/fleet-metric/{metricName}', 'PATCH'] as const
}

export function getPatchFleetMetricMetricNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fleet-metric']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFleetMetricMetricNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fleet-metric'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFleetMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFleetMetricMetricNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobsJobIdQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}', params] as const
}

export function getJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobIdQueryKey>
  >({
    queryKey: getJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutJobsJobIdMutationKey() {
  return ['jobs', '/jobs/{jobId}', 'PUT'] as const
}

export function getPutJobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobsJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteJobsJobIdMutationKey() {
  return ['jobs', '/jobs/{jobId}', 'DELETE'] as const
}

export function getDeleteJobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteJobsJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchJobsJobIdMutationKey() {
  return ['jobs', '/jobs/{jobId}', 'PATCH'] as const
}

export function getPatchJobsJobIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.jobs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.jobs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.jobs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.jobs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchJobsJobIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobTemplatesJobTemplateIdQueryKey(
  params: Parameters<(typeof client)['job-templates']>[0],
) {
  return ['job-templates', '/job-templates/{jobTemplateId}', params] as const
}

export function getJobTemplatesJobTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: Parameters<ReturnType<(typeof client)['job-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobTemplatesJobTemplateIdQueryKey>
  >({
    queryKey: getJobTemplatesJobTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['job-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJobTemplatesJobTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobTemplatesJobTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['job-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJobTemplatesJobTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJobTemplatesJobTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobTemplatesJobTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['job-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJobTemplatesJobTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutJobTemplatesJobTemplateIdMutationKey() {
  return ['job-templates', '/job-templates/{jobTemplateId}', 'PUT'] as const
}

export function getPutJobTemplatesJobTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['job-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutJobTemplatesJobTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['job-templates'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutJobTemplatesJobTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutJobTemplatesJobTemplateIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteJobTemplatesJobTemplateIdMutationKey() {
  return ['job-templates', '/job-templates/{jobTemplateId}', 'DELETE'] as const
}

export function getDeleteJobTemplatesJobTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['job-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteJobTemplatesJobTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['job-templates'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteJobTemplatesJobTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteJobTemplatesJobTemplateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKeysAndCertificateMutationKey() {
  return ['keys-and-certificate', '/keys-and-certificate', 'POST'] as const
}

export function getPostKeysAndCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['keys-and-certificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['keys-and-certificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['keys-and-certificate']['post']>[0]
      options?: Parameters<(typeof client)['keys-and-certificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysAndCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['keys-and-certificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeysAndCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['keys-and-certificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['keys-and-certificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['keys-and-certificate']['post']>[0]
          options?: Parameters<(typeof client)['keys-and-certificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysAndCertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMitigationactionsActionsActionNameQueryKey(
  params: Parameters<typeof client.mitigationactions.actions>[0],
) {
  return ['mitigationactions', '/mitigationactions/actions/{actionName}', params] as const
}

export function getMitigationactionsActionsActionNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMitigationactionsActionsActionNameQueryKey>
  >({
    queryKey: getMitigationactionsActionsActionNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mitigationactions
        .actions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMitigationactionsActionsActionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMitigationactionsActionsActionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMitigationactionsActionsActionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMitigationactionsActionsActionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMitigationactionsActionsActionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMitigationactionsActionsActionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMitigationactionsActionsActionNameMutationKey() {
  return ['mitigationactions', '/mitigationactions/actions/{actionName}', 'POST'] as const
}

export function getPostMitigationactionsActionsActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mitigationactions.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[0]
      options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMitigationactionsActionsActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mitigationactions.actions(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMitigationactionsActionsActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[0]
          options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMitigationactionsActionsActionNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMitigationactionsActionsActionNameMutationKey() {
  return ['mitigationactions', '/mitigationactions/actions/{actionName}', 'DELETE'] as const
}

export function getDeleteMitigationactionsActionsActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mitigationactions.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMitigationactionsActionsActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mitigationactions.actions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMitigationactionsActionsActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMitigationactionsActionsActionNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchMitigationactionsActionsActionNameMutationKey() {
  return ['mitigationactions', '/mitigationactions/actions/{actionName}', 'PATCH'] as const
}

export function getPatchMitigationactionsActionsActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mitigationactions.actions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMitigationactionsActionsActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mitigationactions.actions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMitigationactionsActionsActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMitigationactionsActionsActionNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOtaUpdatesOtaUpdateIdQueryKey(params: Parameters<typeof client.otaUpdates>[0]) {
  return ['otaUpdates', '/otaUpdates/{otaUpdateId}', params] as const
}

export function getOtaUpdatesOtaUpdateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: Parameters<ReturnType<typeof client.otaUpdates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOtaUpdatesOtaUpdateIdQueryKey>
  >({
    queryKey: getOtaUpdatesOtaUpdateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .otaUpdates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOtaUpdatesOtaUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOtaUpdatesOtaUpdateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.otaUpdates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOtaUpdatesOtaUpdateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOtaUpdatesOtaUpdateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOtaUpdatesOtaUpdateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.otaUpdates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOtaUpdatesOtaUpdateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOtaUpdatesOtaUpdateIdMutationKey() {
  return ['otaUpdates', '/otaUpdates/{otaUpdateId}', 'POST'] as const
}

export function getPostOtaUpdatesOtaUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.otaUpdates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.otaUpdates>['post']>[0]
      options?: Parameters<ReturnType<typeof client.otaUpdates>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOtaUpdatesOtaUpdateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.otaUpdates(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOtaUpdatesOtaUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.otaUpdates>['post']>[0]
          options?: Parameters<ReturnType<typeof client.otaUpdates>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOtaUpdatesOtaUpdateIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOtaUpdatesOtaUpdateIdMutationKey() {
  return ['otaUpdates', '/otaUpdates/{otaUpdateId}', 'DELETE'] as const
}

export function getDeleteOtaUpdatesOtaUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.otaUpdates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOtaUpdatesOtaUpdateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.otaUpdates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOtaUpdatesOtaUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOtaUpdatesOtaUpdateIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPoliciesPolicyNameQueryKey(params: Parameters<typeof client.policies>[0]) {
  return ['policies', '/policies/{policyName}', params] as const
}

export function getPoliciesPolicyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: Parameters<ReturnType<typeof client.policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesPolicyNameQueryKey>
  >({
    queryKey: getPoliciesPolicyNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoliciesPolicyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoliciesPolicyNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePoliciesPolicyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoliciesPolicyNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPoliciesPolicyNameMutationKey() {
  return ['policies', '/policies/{policyName}', 'POST'] as const
}

export function getPostPoliciesPolicyNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policies>['post']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPoliciesPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPoliciesPolicyName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.policies>['post']>[0]
          options?: Parameters<ReturnType<typeof client.policies>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPoliciesPolicyNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePoliciesPolicyNameMutationKey() {
  return ['policies', '/policies/{policyName}', 'DELETE'] as const
}

export function getDeletePoliciesPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePoliciesPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePoliciesPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePoliciesPolicyNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPoliciesPolicyNameVersionQueryKey(
  params: Parameters<typeof client.policies>[0],
) {
  return ['policies', '/policies/{policyName}/version', params] as const
}

export function getPoliciesPolicyNameVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  options?: Parameters<ReturnType<typeof client.policies>['version']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesPolicyNameVersionQueryKey>
  >({
    queryKey: getPoliciesPolicyNameVersionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .policies(params)
        .version.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoliciesPolicyNameVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesPolicyNameVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['version']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPoliciesPolicyNameVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePoliciesPolicyNameVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesPolicyNameVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['version']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPoliciesPolicyNameVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPoliciesPolicyNameVersionMutationKey() {
  return ['policies', '/policies/{policyName}/version', 'POST'] as const
}

export function getPostPoliciesPolicyNameVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['version']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policies>['version']['post']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['version']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPoliciesPolicyNameVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).version.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPoliciesPolicyNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['version']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.policies>['version']['post']>[0]
          options?: Parameters<ReturnType<typeof client.policies>['version']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPoliciesPolicyNameVersionMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProvisioningTemplatesTemplateNameProvisioningClaimMutationKey() {
  return [
    'provisioning-templates',
    '/provisioning-templates/{templateName}/provisioning-claim',
    'POST',
  ] as const
}

export function getPostProvisioningTemplatesTemplateNameProvisioningClaimMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['provisioning-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProvisioningTemplatesTemplateNameProvisioningClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['provisioning-templates'](params)[
        'provisioning-claim'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProvisioningTemplatesTemplateNameProvisioningClaim<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProvisioningTemplatesTemplateNameProvisioningClaimMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProvisioningTemplatesQueryKey(
  options?: Parameters<(typeof client)['provisioning-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['provisioning-templates', '/provisioning-templates', keyArgs] as const
}

export function getProvisioningTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['provisioning-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvisioningTemplatesQueryKey>
  >({
    queryKey: getProvisioningTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['provisioning-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProvisioningTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvisioningTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['provisioning-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProvisioningTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProvisioningTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvisioningTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['provisioning-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProvisioningTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProvisioningTemplatesMutationKey() {
  return ['provisioning-templates', '/provisioning-templates', 'POST'] as const
}

export function getPostProvisioningTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['provisioning-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['provisioning-templates']['post']>[0]
      options?: Parameters<(typeof client)['provisioning-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProvisioningTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['provisioning-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProvisioningTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['provisioning-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['provisioning-templates']['post']>[0]
          options?: Parameters<(typeof client)['provisioning-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProvisioningTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProvisioningTemplatesTemplateNameVersionsQueryKey(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'provisioning-templates',
    '/provisioning-templates/{templateName}/versions',
    params,
    keyArgs,
  ] as const
}

export function getProvisioningTemplatesTemplateNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvisioningTemplatesTemplateNameVersionsQueryKey>
  >({
    queryKey: getProvisioningTemplatesTemplateNameVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['provisioning-templates'](params).versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProvisioningTemplatesTemplateNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvisioningTemplatesTemplateNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['provisioning-templates']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvisioningTemplatesTemplateNameVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvisioningTemplatesTemplateNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvisioningTemplatesTemplateNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['provisioning-templates']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvisioningTemplatesTemplateNameVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProvisioningTemplatesTemplateNameVersionsMutationKey() {
  return [
    'provisioning-templates',
    '/provisioning-templates/{templateName}/versions',
    'POST',
  ] as const
}

export function getPostProvisioningTemplatesTemplateNameVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['provisioning-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProvisioningTemplatesTemplateNameVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['provisioning-templates'](params).versions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostProvisioningTemplatesTemplateNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProvisioningTemplatesTemplateNameVersionsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoleAliasesRoleAliasQueryKey(
  params: Parameters<(typeof client)['role-aliases']>[0],
) {
  return ['role-aliases', '/role-aliases/{roleAlias}', params] as const
}

export function getRoleAliasesRoleAliasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: Parameters<ReturnType<(typeof client)['role-aliases']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoleAliasesRoleAliasQueryKey>
  >({
    queryKey: getRoleAliasesRoleAliasQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['role-aliases'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoleAliasesRoleAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleAliasesRoleAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['role-aliases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoleAliasesRoleAliasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoleAliasesRoleAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleAliasesRoleAliasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['role-aliases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoleAliasesRoleAliasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRoleAliasesRoleAliasMutationKey() {
  return ['role-aliases', '/role-aliases/{roleAlias}', 'PUT'] as const
}

export function getPutRoleAliasesRoleAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['role-aliases']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRoleAliasesRoleAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['role-aliases'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRoleAliasesRoleAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRoleAliasesRoleAliasMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoleAliasesRoleAliasMutationKey() {
  return ['role-aliases', '/role-aliases/{roleAlias}', 'POST'] as const
}

export function getPostRoleAliasesRoleAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['role-aliases']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoleAliasesRoleAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['role-aliases'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoleAliasesRoleAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoleAliasesRoleAliasMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRoleAliasesRoleAliasMutationKey() {
  return ['role-aliases', '/role-aliases/{roleAlias}', 'DELETE'] as const
}

export function getDeleteRoleAliasesRoleAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['role-aliases']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRoleAliasesRoleAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['role-aliases'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRoleAliasesRoleAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRoleAliasesRoleAliasMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditScheduledauditsScheduledAuditNameQueryKey(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
) {
  return ['audit', '/audit/scheduledaudits/{scheduledAuditName}', params] as const
}

export function getAuditScheduledauditsScheduledAuditNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditScheduledauditsScheduledAuditNameQueryKey>
  >({
    queryKey: getAuditScheduledauditsScheduledAuditNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit
        .scheduledaudits(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuditScheduledauditsScheduledAuditName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditScheduledauditsScheduledAuditNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuditScheduledauditsScheduledAuditNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditScheduledauditsScheduledAuditName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditScheduledauditsScheduledAuditNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuditScheduledauditsScheduledAuditNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuditScheduledauditsScheduledAuditNameMutationKey() {
  return ['audit', '/audit/scheduledaudits/{scheduledAuditName}', 'POST'] as const
}

export function getPostAuditScheduledauditsScheduledAuditNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audit.scheduledaudits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[0]
      options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditScheduledauditsScheduledAuditNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.scheduledaudits(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditScheduledauditsScheduledAuditName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[0]
          options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditScheduledauditsScheduledAuditNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuditScheduledauditsScheduledAuditNameMutationKey() {
  return ['audit', '/audit/scheduledaudits/{scheduledAuditName}', 'DELETE'] as const
}

export function getDeleteAuditScheduledauditsScheduledAuditNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audit.scheduledaudits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuditScheduledauditsScheduledAuditNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.scheduledaudits(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuditScheduledauditsScheduledAuditName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuditScheduledauditsScheduledAuditNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuditScheduledauditsScheduledAuditNameMutationKey() {
  return ['audit', '/audit/scheduledaudits/{scheduledAuditName}', 'PATCH'] as const
}

export function getPatchAuditScheduledauditsScheduledAuditNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audit.scheduledaudits>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuditScheduledauditsScheduledAuditNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.scheduledaudits(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuditScheduledauditsScheduledAuditName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuditScheduledauditsScheduledAuditNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecurityProfilesSecurityProfileNameQueryKey(
  params: Parameters<(typeof client)['security-profiles']>[0],
) {
  return ['security-profiles', '/security-profiles/{securityProfileName}', params] as const
}

export function getSecurityProfilesSecurityProfileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['security-profiles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityProfilesSecurityProfileNameQueryKey>
  >({
    queryKey: getSecurityProfilesSecurityProfileNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['security-profiles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityProfilesSecurityProfileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesSecurityProfileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['security-profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecurityProfilesSecurityProfileNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecurityProfilesSecurityProfileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesSecurityProfileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['security-profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecurityProfilesSecurityProfileNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSecurityProfilesSecurityProfileNameMutationKey() {
  return ['security-profiles', '/security-profiles/{securityProfileName}', 'POST'] as const
}

export function getPostSecurityProfilesSecurityProfileNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['security-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityProfilesSecurityProfileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profiles'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecurityProfilesSecurityProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecurityProfilesSecurityProfileNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSecurityProfilesSecurityProfileNameMutationKey() {
  return ['security-profiles', '/security-profiles/{securityProfileName}', 'DELETE'] as const
}

export function getDeleteSecurityProfilesSecurityProfileNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['security-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecurityProfilesSecurityProfileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profiles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecurityProfilesSecurityProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSecurityProfilesSecurityProfileNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSecurityProfilesSecurityProfileNameMutationKey() {
  return ['security-profiles', '/security-profiles/{securityProfileName}', 'PATCH'] as const
}

export function getPatchSecurityProfilesSecurityProfileNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['security-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSecurityProfilesSecurityProfileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profiles'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSecurityProfilesSecurityProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSecurityProfilesSecurityProfileNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStreamsStreamIdQueryKey(params: Parameters<typeof client.streams>[0]) {
  return ['streams', '/streams/{streamId}', params] as const
}

export function getStreamsStreamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: Parameters<ReturnType<typeof client.streams>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsStreamIdQueryKey>
  >({
    queryKey: getStreamsStreamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .streams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStreamsStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.streams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStreamsStreamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStreamsStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.streams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStreamsStreamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutStreamsStreamIdMutationKey() {
  return ['streams', '/streams/{streamId}', 'PUT'] as const
}

export function getPutStreamsStreamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.streams>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.streams>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.streams>['put']>[0]
      options?: Parameters<ReturnType<typeof client.streams>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStreamsStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.streams(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.streams>['put']>[0]
          options?: Parameters<ReturnType<typeof client.streams>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStreamsStreamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStreamsStreamIdMutationKey() {
  return ['streams', '/streams/{streamId}', 'POST'] as const
}

export function getPostStreamsStreamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.streams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.streams>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.streams>['post']>[0]
      options?: Parameters<ReturnType<typeof client.streams>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStreamsStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.streams(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.streams>['post']>[0]
          options?: Parameters<ReturnType<typeof client.streams>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStreamsStreamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStreamsStreamIdMutationKey() {
  return ['streams', '/streams/{streamId}', 'DELETE'] as const
}

export function getDeleteStreamsStreamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.streams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStreamsStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.streams(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStreamsStreamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getThingsThingNameQueryKey(params: Parameters<typeof client.things>[0]) {
  return ['things', '/things/{thingName}', params] as const
}

export function getThingsThingNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.things>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThingsThingNameQueryKey>
  >({
    queryKey: getThingsThingNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .things(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThingsThingName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThingsThingNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThingsThingName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThingsThingNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostThingsThingNameMutationKey() {
  return ['things', '/things/{thingName}', 'POST'] as const
}

export function getPostThingsThingNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.things>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.things>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.things>['post']>[0]
      options?: Parameters<ReturnType<typeof client.things>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostThingsThingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.things(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostThingsThingName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.things>['post']>[0]
          options?: Parameters<ReturnType<typeof client.things>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostThingsThingNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteThingsThingNameMutationKey() {
  return ['things', '/things/{thingName}', 'DELETE'] as const
}

export function getDeleteThingsThingNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.things>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.things>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.things>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteThingsThingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.things(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteThingsThingName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.things>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.things>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteThingsThingNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchThingsThingNameMutationKey() {
  return ['things', '/things/{thingName}', 'PATCH'] as const
}

export function getPatchThingsThingNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.things>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.things>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.things>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchThingsThingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.things(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchThingsThingName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.things>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.things>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchThingsThingNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getThingGroupsThingGroupNameQueryKey(
  params: Parameters<(typeof client)['thing-groups']>[0],
) {
  return ['thing-groups', '/thing-groups/{thingGroupName}', params] as const
}

export function getThingGroupsThingGroupNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['thing-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingGroupsThingGroupNameQueryKey>
  >({
    queryKey: getThingGroupsThingGroupNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['thing-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThingGroupsThingGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingGroupsThingGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['thing-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThingGroupsThingGroupNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingGroupsThingGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingGroupsThingGroupNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['thing-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingGroupsThingGroupNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostThingGroupsThingGroupNameMutationKey() {
  return ['thing-groups', '/thing-groups/{thingGroupName}', 'POST'] as const
}

export function getPostThingGroupsThingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['thing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostThingGroupsThingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-groups'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostThingGroupsThingGroupNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteThingGroupsThingGroupNameMutationKey() {
  return ['thing-groups', '/thing-groups/{thingGroupName}', 'DELETE'] as const
}

export function getDeleteThingGroupsThingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['thing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteThingGroupsThingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteThingGroupsThingGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchThingGroupsThingGroupNameMutationKey() {
  return ['thing-groups', '/thing-groups/{thingGroupName}', 'PATCH'] as const
}

export function getPatchThingGroupsThingGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['thing-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchThingGroupsThingGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchThingGroupsThingGroupNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getThingTypesThingTypeNameQueryKey(
  params: Parameters<(typeof client)['thing-types']>[0],
) {
  return ['thing-types', '/thing-types/{thingTypeName}', params] as const
}

export function getThingTypesThingTypeNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: Parameters<ReturnType<(typeof client)['thing-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingTypesThingTypeNameQueryKey>
  >({
    queryKey: getThingTypesThingTypeNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['thing-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThingTypesThingTypeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingTypesThingTypeNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['thing-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThingTypesThingTypeNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingTypesThingTypeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingTypesThingTypeNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['thing-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingTypesThingTypeNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostThingTypesThingTypeNameMutationKey() {
  return ['thing-types', '/thing-types/{thingTypeName}', 'POST'] as const
}

export function getPostThingTypesThingTypeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['thing-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostThingTypesThingTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-types'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostThingTypesThingTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostThingTypesThingTypeNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteThingTypesThingTypeNameMutationKey() {
  return ['thing-types', '/thing-types/{thingTypeName}', 'DELETE'] as const
}

export function getDeleteThingTypesThingTypeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['thing-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteThingTypesThingTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-types'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteThingTypesThingTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteThingTypesThingTypeNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRulesRuleNameQueryKey(params: Parameters<typeof client.rules>[0]) {
  return ['rules', '/rules/{ruleName}', params] as const
}

export function getRulesRuleNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesRuleNameQueryKey>
  >({
    queryKey: getRulesRuleNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRulesRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesRuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRulesRuleNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRulesRuleName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesRuleNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRulesRuleNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRulesRuleNameMutationKey() {
  return ['rules', '/rules/{ruleName}', 'POST'] as const
}

export function getPostRulesRuleNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rules>['post']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesRuleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.rules>['post']>[0]
          options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRulesRuleNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRulesRuleNameMutationKey() {
  return ['rules', '/rules/{ruleName}', 'DELETE'] as const
}

export function getDeleteRulesRuleNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRulesRuleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRulesRuleNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRulesRuleNameMutationKey() {
  return ['rules', '/rules/{ruleName}', 'PATCH'] as const
}

export function getPatchRulesRuleNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRulesRuleNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRulesRuleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.rules>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.rules>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRulesRuleNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDestinationsQueryKey(options?: Parameters<typeof client.destinations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['destinations', '/destinations', keyArgs] as const
}

export function getDestinationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(options?: Parameters<typeof client.destinations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDestinationsQueryKey>
  >({
    queryKey: getDestinationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.destinations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestinations<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.destinations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestinationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestinations<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.destinations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestinationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDestinationsMutationKey() {
  return ['destinations', '/destinations', 'POST'] as const
}

export function getPostDestinationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.destinations.post>[0]
      options?: Parameters<typeof client.destinations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.destinations.post>[0]
          options?: Parameters<typeof client.destinations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDestinationsMutationKey() {
  return ['destinations', '/destinations', 'PATCH'] as const
}

export function getPatchDestinationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.destinations.patch>[0]
      options?: Parameters<typeof client.destinations.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.destinations.patch>[0]
          options?: Parameters<typeof client.destinations.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditConfigurationQueryKey() {
  return ['audit', '/audit/configuration'] as const
}

export function getAuditConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.audit.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.get>>['error'], null>,
>(options?: Parameters<typeof client.audit.configuration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.audit.configuration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuditConfigurationQueryKey>
  >({
    queryKey: getAuditConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.audit.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audit.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuditConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.audit.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audit.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuditConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteAuditConfigurationMutationKey() {
  return ['audit', '/audit/configuration', 'DELETE'] as const
}

export function getDeleteAuditConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audit.configuration.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.audit.configuration.delete>[0]
      options?: Parameters<typeof client.audit.configuration.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuditConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.configuration.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuditConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.configuration.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.audit.configuration.delete>[0]
          options?: Parameters<typeof client.audit.configuration.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuditConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuditConfigurationMutationKey() {
  return ['audit', '/audit/configuration', 'PATCH'] as const
}

export function getPatchAuditConfigurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audit.configuration.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audit.configuration.patch>[0]
      options?: Parameters<typeof client.audit.configuration.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuditConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.configuration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuditConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.configuration.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.audit.configuration.patch>[0]
          options?: Parameters<typeof client.audit.configuration.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuditConfigurationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuditSuppressionsDeleteMutationKey() {
  return ['audit', '/audit/suppressions/delete', 'POST'] as const
}

export function getPostAuditSuppressionsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.audit.suppressions.delete.post>[0]
      options?: Parameters<typeof client.audit.suppressions.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditSuppressionsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.suppressions.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditSuppressionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.suppressions.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.audit.suppressions.delete.post>[0]
          options?: Parameters<typeof client.audit.suppressions.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditSuppressionsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCacertificateCaCertificateIdQueryKey(
  params: Parameters<typeof client.cacertificate>[0],
) {
  return ['cacertificate', '/cacertificate/{caCertificateId}', params] as const
}

export function getCacertificateCaCertificateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: Parameters<ReturnType<typeof client.cacertificate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCacertificateCaCertificateIdQueryKey>
  >({
    queryKey: getCacertificateCaCertificateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cacertificate(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCacertificateCaCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCacertificateCaCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cacertificate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCacertificateCaCertificateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCacertificateCaCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCacertificateCaCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cacertificate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCacertificateCaCertificateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCacertificateCaCertificateIdMutationKey() {
  return ['cacertificate', '/cacertificate/{caCertificateId}', 'PUT'] as const
}

export function getPutCacertificateCaCertificateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cacertificate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cacertificate>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.cacertificate>['put']>[0]
      options?: Parameters<ReturnType<typeof client.cacertificate>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCacertificateCaCertificateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cacertificate(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCacertificateCaCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cacertificate>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.cacertificate>['put']>[0]
          options?: Parameters<ReturnType<typeof client.cacertificate>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCacertificateCaCertificateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCacertificateCaCertificateIdMutationKey() {
  return ['cacertificate', '/cacertificate/{caCertificateId}', 'DELETE'] as const
}

export function getDeleteCacertificateCaCertificateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cacertificate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cacertificate>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCacertificateCaCertificateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cacertificate(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCacertificateCaCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cacertificate>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCacertificateCaCertificateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCertificatesCertificateIdQueryKey(
  params: Parameters<typeof client.certificates>[0],
) {
  return ['certificates', '/certificates/{certificateId}', params] as const
}

export function getCertificatesCertificateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificates>[0],
  options?: Parameters<ReturnType<typeof client.certificates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCertificatesCertificateIdQueryKey>
  >({
    queryKey: getCertificatesCertificateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .certificates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCertificatesCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCertificatesCertificateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCertificatesCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCertificatesCertificateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCertificatesCertificateIdMutationKey() {
  return ['certificates', '/certificates/{certificateId}', 'DELETE'] as const
}

export function getDeleteCertificatesCertificateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.certificates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.certificates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.certificates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCertificatesCertificateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.certificates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCertificatesCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.certificates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.certificates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.certificates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCertificatesCertificateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberMutationKey() {
  return [
    'things',
    '/things/{thingName}/jobs/{jobId}/executionNumber/{executionNumber}',
    'DELETE',
  ] as const
}

export function getDeleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .things(params)
        .jobs(params2)
        .executionNumber(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteThingsThingNameJobsJobIdExecutionNumberExecutionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPoliciesPolicyNameVersionPolicyVersionIdQueryKey(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
) {
  return ['policies', '/policies/{policyName}/version/{policyVersionId}', params, params2] as const
}

export function getPoliciesPolicyNameVersionPolicyVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesPolicyNameVersionPolicyVersionIdQueryKey>
  >({
    queryKey: getPoliciesPolicyNameVersionPolicyVersionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .policies(params)
        .version(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoliciesPolicyNameVersionPolicyVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesPolicyNameVersionPolicyVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPoliciesPolicyNameVersionPolicyVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePoliciesPolicyNameVersionPolicyVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesPolicyNameVersionPolicyVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPoliciesPolicyNameVersionPolicyVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePoliciesPolicyNameVersionPolicyVersionIdMutationKey() {
  return ['policies', '/policies/{policyName}/version/{policyVersionId}', 'DELETE'] as const
}

export function getDeletePoliciesPolicyNameVersionPolicyVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePoliciesPolicyNameVersionPolicyVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).version(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePoliciesPolicyNameVersionPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.policies>['version']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePoliciesPolicyNameVersionPolicyVersionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPoliciesPolicyNameVersionPolicyVersionIdMutationKey() {
  return ['policies', '/policies/{policyName}/version/{policyVersionId}', 'PATCH'] as const
}

export function getPatchPoliciesPolicyNameVersionPolicyVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPoliciesPolicyNameVersionPolicyVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).version(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPoliciesPolicyNameVersionPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.policies>['version']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPoliciesPolicyNameVersionPolicyVersionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProvisioningTemplatesTemplateNameQueryKey(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
) {
  return ['provisioning-templates', '/provisioning-templates/{templateName}', params] as const
}

export function getProvisioningTemplatesTemplateNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvisioningTemplatesTemplateNameQueryKey>
  >({
    queryKey: getProvisioningTemplatesTemplateNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['provisioning-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProvisioningTemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvisioningTemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvisioningTemplatesTemplateNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvisioningTemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvisioningTemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvisioningTemplatesTemplateNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProvisioningTemplatesTemplateNameMutationKey() {
  return ['provisioning-templates', '/provisioning-templates/{templateName}', 'DELETE'] as const
}

export function getDeleteProvisioningTemplatesTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['provisioning-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProvisioningTemplatesTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['provisioning-templates'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProvisioningTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProvisioningTemplatesTemplateNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchProvisioningTemplatesTemplateNameMutationKey() {
  return ['provisioning-templates', '/provisioning-templates/{templateName}', 'PATCH'] as const
}

export function getPatchProvisioningTemplatesTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['provisioning-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProvisioningTemplatesTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['provisioning-templates'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProvisioningTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProvisioningTemplatesTemplateNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProvisioningTemplatesTemplateNameVersionsVersionIdQueryKey(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  params2: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']>[0],
) {
  return [
    'provisioning-templates',
    '/provisioning-templates/{templateName}/versions/{versionId}',
    params,
    params2,
  ] as const
}

export function getProvisioningTemplatesTemplateNameVersionsVersionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  params2: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvisioningTemplatesTemplateNameVersionsVersionIdQueryKey>
  >({
    queryKey: getProvisioningTemplatesTemplateNameVersionsVersionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['provisioning-templates'](params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProvisioningTemplatesTemplateNameVersionsVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  params2: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvisioningTemplatesTemplateNameVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProvisioningTemplatesTemplateNameVersionsVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProvisioningTemplatesTemplateNameVersionsVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  params2: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProvisioningTemplatesTemplateNameVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProvisioningTemplatesTemplateNameVersionsVersionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProvisioningTemplatesTemplateNameVersionsVersionIdMutationKey() {
  return [
    'provisioning-templates',
    '/provisioning-templates/{templateName}/versions/{versionId}',
    'DELETE',
  ] as const
}

export function getDeleteProvisioningTemplatesTemplateNameVersionsVersionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  params2: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProvisioningTemplatesTemplateNameVersionsVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['provisioning-templates'](params)
        .versions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProvisioningTemplatesTemplateNameVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  params2: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['provisioning-templates']>['versions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteProvisioningTemplatesTemplateNameVersionsVersionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegistrationcodeQueryKey() {
  return ['registrationcode', '/registrationcode'] as const
}

export function getRegistrationcodeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrationcode.get>>['error'], null>,
>(options?: Parameters<typeof client.registrationcode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationcodeQueryKey>
  >({
    queryKey: getRegistrationcodeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.registrationcode.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegistrationcode<
  TData = Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrationcode.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrationcode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRegistrationcodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegistrationcode<
  TData = Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registrationcode.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegistrationcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registrationcode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRegistrationcodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRegistrationcodeMutationKey() {
  return ['registrationcode', '/registrationcode', 'DELETE'] as const
}

export function getDeleteRegistrationcodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registrationcode.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registrationcode.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.registrationcode.delete>[0]
      options?: Parameters<typeof client.registrationcode.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRegistrationcodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registrationcode.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegistrationcode<
  TError = Exclude<Awaited<ReturnType<typeof client.registrationcode.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.registrationcode.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.registrationcode.delete>[0]
          options?: Parameters<typeof client.registrationcode.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRegistrationcodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDestinationsArnQueryKey(params: Parameters<typeof client.destinations>[0]) {
  return ['destinations', '/destinations/{arn}', params] as const
}

export function getDestinationsArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: Parameters<ReturnType<typeof client.destinations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestinationsArnQueryKey>
  >({
    queryKey: getDestinationsArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .destinations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestinationsArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestinationsArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestinationsArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestinationsArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDestinationsArnMutationKey() {
  return ['destinations', '/destinations/{arn}', 'DELETE'] as const
}

export function getDeleteDestinationsArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDestinationsArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDestinationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDestinationsArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2LoggingLevelTargetTypeTargetNameMutationKey() {
  return [
    'v2LoggingLevel#targetType&targetName',
    '/v2LoggingLevel#targetType&targetName',
    'DELETE',
  ] as const
}

export function getDeleteV2LoggingLevelTargetTypeTargetNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[0]
      options: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2LoggingLevelTargetTypeTargetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v2LoggingLevel#targetType&targetName'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2LoggingLevelTargetTypeTargetName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[0]
          options: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2LoggingLevelTargetTypeTargetNameMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostThingTypesThingTypeNameDeprecateMutationKey() {
  return ['thing-types', '/thing-types/{thingTypeName}/deprecate', 'POST'] as const
}

export function getPostThingTypesThingTypeNameDeprecateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['thing-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostThingTypesThingTypeNameDeprecateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-types'](params).deprecate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostThingTypesThingTypeNameDeprecate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostThingTypesThingTypeNameDeprecateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditFindingsFindingIdQueryKey(
  params: Parameters<typeof client.audit.findings>[0],
) {
  return ['audit', '/audit/findings/{findingId}', params] as const
}

export function getAuditFindingsFindingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.findings>[0],
  options?: Parameters<ReturnType<typeof client.audit.findings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditFindingsFindingIdQueryKey>
  >({
    queryKey: getAuditFindingsFindingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit
        .findings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuditFindingsFindingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.findings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditFindingsFindingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.findings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuditFindingsFindingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditFindingsFindingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.findings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditFindingsFindingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.findings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuditFindingsFindingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuditMitigationactionsTasksTaskIdQueryKey(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
) {
  return ['audit', '/audit/mitigationactions/tasks/{taskId}', params] as const
}

export function getAuditMitigationactionsTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditMitigationactionsTasksTaskIdQueryKey>
  >({
    queryKey: getAuditMitigationactionsTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit.mitigationactions
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuditMitigationactionsTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditMitigationactionsTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuditMitigationactionsTasksTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditMitigationactionsTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditMitigationactionsTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuditMitigationactionsTasksTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuditMitigationactionsTasksTaskIdMutationKey() {
  return ['audit', '/audit/mitigationactions/tasks/{taskId}', 'POST'] as const
}

export function getPostAuditMitigationactionsTasksTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.audit.mitigationactions.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditMitigationactionsTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.mitigationactions.tasks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditMitigationactionsTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[0]
          options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditMitigationactionsTasksTaskIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuditSuppressionsDescribeMutationKey() {
  return ['audit', '/audit/suppressions/describe', 'POST'] as const
}

export function getPostAuditSuppressionsDescribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.describe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.describe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.audit.suppressions.describe.post>[0]
      options?: Parameters<typeof client.audit.suppressions.describe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditSuppressionsDescribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.suppressions.describe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditSuppressionsDescribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.describe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.suppressions.describe.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.audit.suppressions.describe.post>[0]
          options?: Parameters<typeof client.audit.suppressions.describe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditSuppressionsDescribeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditTasksTaskIdQueryKey(params: Parameters<typeof client.audit.tasks>[0]) {
  return ['audit', '/audit/tasks/{taskId}', params] as const
}

export function getAuditTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.tasks>[0],
  options?: Parameters<ReturnType<typeof client.audit.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditTasksTaskIdQueryKey>
  >({
    queryKey: getAuditTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuditTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuditTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.audit.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuditTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDetectMitigationactionsTasksTaskIdQueryKey(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
) {
  return ['detect', '/detect/mitigationactions/tasks/{taskId}', params] as const
}

export function getDetectMitigationactionsTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectMitigationactionsTasksTaskIdQueryKey>
  >({
    queryKey: getDetectMitigationactionsTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.detect.mitigationactions
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectMitigationactionsTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectMitigationactionsTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectMitigationactionsTasksTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectMitigationactionsTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectMitigationactionsTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectMitigationactionsTasksTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDetectMitigationactionsTasksTaskIdMutationKey() {
  return ['detect', '/detect/mitigationactions/tasks/{taskId}', 'PUT'] as const
}

export function getPutDetectMitigationactionsTasksTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detect.mitigationactions.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDetectMitigationactionsTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detect.mitigationactions.tasks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDetectMitigationactionsTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDetectMitigationactionsTasksTaskIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEndpointQueryKey(options?: Parameters<typeof client.endpoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint', '/endpoint', keyArgs] as const
}

export function getEndpointQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(options?: Parameters<typeof client.endpoint.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEndpointQueryKey>
  >({
    queryKey: getEndpointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.endpoint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEndpoint<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEndpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEndpoint<
  TData = Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.endpoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEndpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventConfigurationsQueryKey() {
  return ['event-configurations', '/event-configurations'] as const
}

export function getEventConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['event-configurations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventConfigurationsQueryKey>
  >({
    queryKey: getEventConfigurationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['event-configurations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['event-configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['event-configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchEventConfigurationsMutationKey() {
  return ['event-configurations', '/event-configurations', 'PATCH'] as const
}

export function getPatchEventConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['event-configurations']['patch']>[0]
      options?: Parameters<(typeof client)['event-configurations']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEventConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['event-configurations'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-configurations']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['event-configurations']['patch']>[0]
          options?: Parameters<(typeof client)['event-configurations']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEventConfigurationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndicesIndexNameQueryKey(params: Parameters<typeof client.indices>[0]) {
  return ['indices', '/indices/{indexName}', params] as const
}

export function getIndicesIndexNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indices>[0],
  options?: Parameters<ReturnType<typeof client.indices>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndicesIndexNameQueryKey>
  >({
    queryKey: getIndicesIndexNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndicesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndicesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndicesIndexNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndicesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndicesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndicesIndexNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThingsThingNameJobsJobIdQueryKey(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/jobs/{jobId}', params, params2, keyArgs] as const
}

export function getThingsThingNameJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingsThingNameJobsJobIdQueryKey>
  >({
    queryKey: getThingsThingNameJobsJobIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .things(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThingsThingNameJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThingsThingNameJobsJobIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingsThingNameJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingsThingNameJobsJobIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getManagedJobTemplatesTemplateNameQueryKey(
  params: Parameters<(typeof client)['managed-job-templates']>[0],
  options?: Parameters<ReturnType<(typeof client)['managed-job-templates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'managed-job-templates',
    '/managed-job-templates/{templateName}',
    params,
    keyArgs,
  ] as const
}

export function getManagedJobTemplatesTemplateNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['managed-job-templates']>[0],
  options?: Parameters<ReturnType<(typeof client)['managed-job-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagedJobTemplatesTemplateNameQueryKey>
  >({
    queryKey: getManagedJobTemplatesTemplateNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['managed-job-templates'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useManagedJobTemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['managed-job-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManagedJobTemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['managed-job-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getManagedJobTemplatesTemplateNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseManagedJobTemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['managed-job-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManagedJobTemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['managed-job-templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getManagedJobTemplatesTemplateNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThingRegistrationTasksTaskIdQueryKey(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
) {
  return ['thing-registration-tasks', '/thing-registration-tasks/{taskId}', params] as const
}

export function getThingRegistrationTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client)['thing-registration-tasks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingRegistrationTasksTaskIdQueryKey>
  >({
    queryKey: getThingRegistrationTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['thing-registration-tasks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThingRegistrationTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingRegistrationTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['thing-registration-tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThingRegistrationTasksTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingRegistrationTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingRegistrationTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['thing-registration-tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingRegistrationTasksTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRulesRuleNameDisableMutationKey() {
  return ['rules', '/rules/{ruleName}/disable', 'POST'] as const
}

export function getPostRulesRuleNameDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesRuleNameDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params).disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesRuleNameDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRulesRuleNameDisableMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRulesRuleNameEnableMutationKey() {
  return ['rules', '/rules/{ruleName}/enable', 'POST'] as const
}

export function getPostRulesRuleNameEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesRuleNameEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesRuleNameEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRulesRuleNameEnableMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBehaviorModelTrainingSummariesQueryKey(
  options?: Parameters<(typeof client)['behavior-model-training']['summaries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['behavior-model-training', '/behavior-model-training/summaries', keyArgs] as const
}

export function getBehaviorModelTrainingSummariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['behavior-model-training']['summaries']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBehaviorModelTrainingSummariesQueryKey>
  >({
    queryKey: getBehaviorModelTrainingSummariesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['behavior-model-training'].summaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBehaviorModelTrainingSummaries<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBehaviorModelTrainingSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['behavior-model-training']['summaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBehaviorModelTrainingSummariesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBehaviorModelTrainingSummaries<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBehaviorModelTrainingSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['behavior-model-training']['summaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBehaviorModelTrainingSummariesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndicesBucketsMutationKey() {
  return ['indices', '/indices/buckets', 'POST'] as const
}

export function getPostIndicesBucketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.buckets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indices.buckets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indices.buckets.post>[0]
      options?: Parameters<typeof client.indices.buckets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndicesBucketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indices.buckets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndicesBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.buckets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indices.buckets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.indices.buckets.post>[0]
          options?: Parameters<typeof client.indices.buckets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndicesBucketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIndicesCardinalityMutationKey() {
  return ['indices', '/indices/cardinality', 'POST'] as const
}

export function getPostIndicesCardinalityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.cardinality.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indices.cardinality.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indices.cardinality.post>[0]
      options?: Parameters<typeof client.indices.cardinality.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndicesCardinalityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indices.cardinality.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndicesCardinality<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.cardinality.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indices.cardinality.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indices.cardinality.post>[0]
          options?: Parameters<typeof client.indices.cardinality.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndicesCardinalityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEffectivePoliciesMutationKey() {
  return ['effective-policies', '/effective-policies', 'POST'] as const
}

export function getPostEffectivePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['effective-policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['effective-policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['effective-policies']['post']>[0]
      options?: Parameters<(typeof client)['effective-policies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEffectivePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['effective-policies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEffectivePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['effective-policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['effective-policies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['effective-policies']['post']>[0]
          options?: Parameters<(typeof client)['effective-policies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEffectivePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexingConfigQueryKey() {
  return ['indexing', '/indexing/config'] as const
}

export function getIndexingConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexing.config.get>>['error'], null>,
>(options?: Parameters<typeof client.indexing.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexingConfigQueryKey>
  >({
    queryKey: getIndexingConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexing.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexingConfig<
  TData = Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexing.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexingConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexing.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexingConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexingConfig<
  TData = Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexing.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexingConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexing.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexingConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndexingConfigMutationKey() {
  return ['indexing', '/indexing/config', 'POST'] as const
}

export function getPostIndexingConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexing.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indexing.config.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indexing.config.post>[0]
      options?: Parameters<typeof client.indexing.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexingConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexing.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexingConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.indexing.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indexing.config.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.indexing.config.post>[0]
          options?: Parameters<typeof client.indexing.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexingConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobsJobIdJobDocumentQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}/job-document', params] as const
}

export function getJobsJobIdJobDocumentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['job-document']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobIdJobDocumentQueryKey>
  >({
    queryKey: getJobsJobIdJobDocumentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        ['job-document'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobIdJobDocument<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdJobDocumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['job-document']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJobsJobIdJobDocumentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJobsJobIdJobDocument<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdJobDocumentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['job-document']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJobsJobIdJobDocumentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLoggingOptionsQueryKey() {
  return ['loggingOptions', '/loggingOptions'] as const
}

export function getLoggingOptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loggingOptions.get>>['error'], null>,
>(options?: Parameters<typeof client.loggingOptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoggingOptionsQueryKey>
  >({
    queryKey: getLoggingOptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.loggingOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLoggingOptions<
  TData = Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loggingOptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoggingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.loggingOptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLoggingOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLoggingOptions<
  TData = Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.loggingOptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoggingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.loggingOptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLoggingOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLoggingOptionsMutationKey() {
  return ['loggingOptions', '/loggingOptions', 'POST'] as const
}

export function getPostLoggingOptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.loggingOptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.loggingOptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.loggingOptions.post>[0]
      options?: Parameters<typeof client.loggingOptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoggingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.loggingOptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLoggingOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.loggingOptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.loggingOptions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.loggingOptions.post>[0]
          options?: Parameters<typeof client.loggingOptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLoggingOptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIndicesPercentilesMutationKey() {
  return ['indices', '/indices/percentiles', 'POST'] as const
}

export function getPostIndicesPercentilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.percentiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indices.percentiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indices.percentiles.post>[0]
      options?: Parameters<typeof client.indices.percentiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndicesPercentilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indices.percentiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndicesPercentiles<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.percentiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indices.percentiles.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indices.percentiles.post>[0]
          options?: Parameters<typeof client.indices.percentiles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndicesPercentilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIndicesStatisticsMutationKey() {
  return ['indices', '/indices/statistics', 'POST'] as const
}

export function getPostIndicesStatisticsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indices.statistics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indices.statistics.post>[0]
      options?: Parameters<typeof client.indices.statistics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndicesStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indices.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndicesStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.statistics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.indices.statistics.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.indices.statistics.post>[0]
          options?: Parameters<typeof client.indices.statistics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndicesStatisticsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LoggingOptionsQueryKey() {
  return ['v2LoggingOptions', '/v2LoggingOptions'] as const
}

export function getV2LoggingOptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>['error'], null>,
>(options?: Parameters<typeof client.v2LoggingOptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LoggingOptionsQueryKey>
  >({
    queryKey: getV2LoggingOptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2LoggingOptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LoggingOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoggingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2LoggingOptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LoggingOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LoggingOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoggingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2LoggingOptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LoggingOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2LoggingOptionsMutationKey() {
  return ['v2LoggingOptions', '/v2LoggingOptions', 'POST'] as const
}

export function getPostV2LoggingOptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingOptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2LoggingOptions.post>[0]
      options?: Parameters<typeof client.v2LoggingOptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoggingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2LoggingOptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoggingOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingOptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2LoggingOptions.post>[0]
          options?: Parameters<typeof client.v2LoggingOptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoggingOptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActiveViolationsQueryKey(
  options?: Parameters<(typeof client)['active-violations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['active-violations', '/active-violations', keyArgs] as const
}

export function getActiveViolationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['active-violations']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['active-violations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActiveViolationsQueryKey>
  >({
    queryKey: getActiveViolationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['active-violations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActiveViolations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['active-violations']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActiveViolationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['active-violations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActiveViolationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActiveViolations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['active-violations']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActiveViolationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['active-violations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActiveViolationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAttachedPoliciesTargetMutationKey() {
  return ['attached-policies', '/attached-policies/{target}', 'POST'] as const
}

export function getPostAttachedPoliciesTargetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attached-policies']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['attached-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['attached-policies']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachedPoliciesTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attached-policies'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAttachedPoliciesTarget<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attached-policies']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['attached-policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['attached-policies']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAttachedPoliciesTargetMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuditFindingsMutationKey() {
  return ['audit', '/audit/findings', 'POST'] as const
}

export function getPostAuditFindingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.findings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audit.findings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audit.findings.post>[0]
      options?: Parameters<typeof client.audit.findings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.findings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditFindings<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.findings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.audit.findings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.audit.findings.post>[0]
          options?: Parameters<typeof client.audit.findings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditFindingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditMitigationactionsExecutionsTaskIdFindingIdQueryKey(
  options: Parameters<
    (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/mitigationactions/executions#taskId&findingId', keyArgs] as const
}

export function getAuditMitigationactionsExecutionsTaskIdFindingIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditMitigationactionsExecutionsTaskIdFindingIdQueryKey>
  >({
    queryKey: getAuditMitigationactionsExecutionsTaskIdFindingIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit.mitigationactions[
        'executions#taskId&findingId'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuditMitigationactionsExecutionsTaskIdFindingId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditMitigationactionsExecutionsTaskIdFindingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAuditMitigationactionsExecutionsTaskIdFindingIdQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditMitigationactionsExecutionsTaskIdFindingId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditMitigationactionsExecutionsTaskIdFindingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAuditMitigationactionsExecutionsTaskIdFindingIdQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuditMitigationactionsTasksStartTimeEndTimeQueryKey(
  options: Parameters<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/mitigationactions/tasks#startTime&endTime', keyArgs] as const
}

export function getAuditMitigationactionsTasksStartTimeEndTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditMitigationactionsTasksStartTimeEndTimeQueryKey>
  >({
    queryKey: getAuditMitigationactionsTasksStartTimeEndTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit.mitigationactions['tasks#startTime&endTime'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditMitigationactionsTasksStartTimeEndTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditMitigationactionsTasksStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAuditMitigationactionsTasksStartTimeEndTimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditMitigationactionsTasksStartTimeEndTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditMitigationactionsTasksStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAuditMitigationactionsTasksStartTimeEndTimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAuditSuppressionsListMutationKey() {
  return ['audit', '/audit/suppressions/list', 'POST'] as const
}

export function getPostAuditSuppressionsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.suppressions.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.list.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.audit.suppressions.list.post>[0]
      options?: Parameters<typeof client.audit.suppressions.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditSuppressionsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.suppressions.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditSuppressionsList<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.suppressions.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.suppressions.list.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.audit.suppressions.list.post>[0]
          options?: Parameters<typeof client.audit.suppressions.list.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditSuppressionsListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuditTasksStartTimeEndTimeQueryKey(
  options: Parameters<(typeof client.audit)['tasks#startTime&endTime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/tasks#startTime&endTime', keyArgs] as const
}

export function getAuditTasksStartTimeEndTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.audit)['tasks#startTime&endTime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditTasksStartTimeEndTimeQueryKey>
  >({
    queryKey: getAuditTasksStartTimeEndTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit['tasks#startTime&endTime'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditTasksStartTimeEndTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditTasksStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.audit)['tasks#startTime&endTime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAuditTasksStartTimeEndTimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditTasksStartTimeEndTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditTasksStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.audit)['tasks#startTime&endTime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAuditTasksStartTimeEndTimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthorizersIndexQueryKey(
  options?: Parameters<typeof client.authorizers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorizers', '/authorizers/', keyArgs] as const
}

export function getAuthorizersIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorizers.get>>['error'], null>,
>(options?: Parameters<typeof client.authorizers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthorizersIndexQueryKey>
  >({
    queryKey: getAuthorizersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authorizers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthorizersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorizers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authorizers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthorizersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthorizersIndex<
  TData = Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorizers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizersIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authorizers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthorizersIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBillingGroupsQueryKey(
  options?: Parameters<(typeof client)['billing-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing-groups', '/billing-groups', keyArgs] as const
}

export function getBillingGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['billing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['billing-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['billing-groups']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['billing-groups']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBillingGroupsQueryKey>
  >({
    queryKey: getBillingGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['billing-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['billing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['billing-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['billing-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['billing-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBillingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBillingGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['billing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['billing-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['billing-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['billing-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBillingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCacertificatesQueryKey(
  options?: Parameters<typeof client.cacertificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cacertificates', '/cacertificates', keyArgs] as const
}

export function getCacertificatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cacertificates.get>>['error'], null>,
>(options?: Parameters<typeof client.cacertificates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCacertificatesQueryKey>
  >({
    queryKey: getCacertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cacertificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCacertificates<
  TData = Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cacertificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCacertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cacertificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCacertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCacertificates<
  TData = Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cacertificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCacertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cacertificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCacertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCertificatesByCaCaCertificateIdQueryKey(
  params: Parameters<(typeof client)['certificates-by-ca']>[0],
  options?: Parameters<ReturnType<(typeof client)['certificates-by-ca']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['certificates-by-ca', '/certificates-by-ca/{caCertificateId}', params, keyArgs] as const
}

export function getCertificatesByCaCaCertificateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['certificates-by-ca']>[0],
  options?: Parameters<ReturnType<(typeof client)['certificates-by-ca']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCertificatesByCaCaCertificateIdQueryKey>
  >({
    queryKey: getCertificatesByCaCaCertificateIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['certificates-by-ca'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCertificatesByCaCaCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['certificates-by-ca']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesByCaCaCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['certificates-by-ca']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCertificatesByCaCaCertificateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCertificatesByCaCaCertificateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['certificates-by-ca']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesByCaCaCertificateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['certificates-by-ca']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCertificatesByCaCaCertificateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCustomMetricsQueryKey(
  options?: Parameters<(typeof client)['custom-metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom-metrics', '/custom-metrics', keyArgs] as const
}

export function getCustomMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['custom-metrics']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCustomMetricsQueryKey>
  >({
    queryKey: getCustomMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['custom-metrics'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['custom-metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['custom-metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDetectMitigationactionsExecutionsQueryKey(
  options?: Parameters<typeof client.detect.mitigationactions.executions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detect', '/detect/mitigationactions/executions', keyArgs] as const
}

export function getDetectMitigationactionsExecutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.detect.mitigationactions.executions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectMitigationactionsExecutionsQueryKey>
  >({
    queryKey: getDetectMitigationactionsExecutionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.detect.mitigationactions.executions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDetectMitigationactionsExecutions<
  TData = Extract<
    Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectMitigationactionsExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.detect.mitigationactions.executions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectMitigationactionsExecutionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectMitigationactionsExecutions<
  TData = Extract<
    Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectMitigationactionsExecutionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.detect.mitigationactions.executions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectMitigationactionsExecutionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDetectMitigationactionsTasksStartTimeEndTimeQueryKey(
  options: Parameters<
    (typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detect', '/detect/mitigationactions/tasks#startTime&endTime', keyArgs] as const
}

export function getDetectMitigationactionsTasksStartTimeEndTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectMitigationactionsTasksStartTimeEndTimeQueryKey>
  >({
    queryKey: getDetectMitigationactionsTasksStartTimeEndTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.detect.mitigationactions['tasks#startTime&endTime'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDetectMitigationactionsTasksStartTimeEndTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectMitigationactionsTasksStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDetectMitigationactionsTasksStartTimeEndTimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectMitigationactionsTasksStartTimeEndTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectMitigationactionsTasksStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDetectMitigationactionsTasksStartTimeEndTimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDimensionsQueryKey(options?: Parameters<typeof client.dimensions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dimensions', '/dimensions', keyArgs] as const
}

export function getDimensionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dimensions.get>>['error'], null>,
>(options?: Parameters<typeof client.dimensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDimensionsQueryKey>
  >({
    queryKey: getDimensionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dimensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDimensions<
  TData = Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dimensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDimensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dimensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDimensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDimensions<
  TData = Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dimensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDimensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dimensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDimensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainConfigurationsQueryKey(
  options?: Parameters<typeof client.domainConfigurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domainConfigurations', '/domainConfigurations', keyArgs] as const
}

export function getDomainConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.domainConfigurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domainConfigurations.get>>['error'], null>,
>(options?: Parameters<typeof client.domainConfigurations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domainConfigurations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainConfigurationsQueryKey>
  >({
    queryKey: getDomainConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domainConfigurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomainConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.domainConfigurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domainConfigurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domainConfigurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domainConfigurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.domainConfigurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domainConfigurations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.domainConfigurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domainConfigurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFleetMetricsQueryKey(
  options?: Parameters<(typeof client)['fleet-metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fleet-metrics', '/fleet-metrics', keyArgs] as const
}

export function getFleetMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['fleet-metrics']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFleetMetricsQueryKey>
  >({
    queryKey: getFleetMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['fleet-metrics'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFleetMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFleetMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['fleet-metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFleetMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFleetMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFleetMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['fleet-metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFleetMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIndicesQueryKey(options?: Parameters<typeof client.indices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indices', '/indices', keyArgs] as const
}

export function getIndicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indices.get>>['error'], null>,
>(options?: Parameters<typeof client.indices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndicesQueryKey>
  >({
    queryKey: getIndicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndices<
  TData = Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndices<
  TData = Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobsJobIdThingsQueryKey(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['things']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/{jobId}/things', params, keyArgs] as const
}

export function getJobsJobIdThingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['things']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobIdThingsQueryKey>
  >({
    queryKey: getJobsJobIdThingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .things.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobIdThings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdThingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['things']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobIdThingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobIdThings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdThingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['things']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobIdThingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThingsThingNameJobsQueryKey(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/jobs', params, keyArgs] as const
}

export function getThingsThingNameJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingsThingNameJobsQueryKey>
  >({
    queryKey: getThingsThingNameJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .things(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThingsThingNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThingsThingNameJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingsThingNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingsThingNameJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getJobTemplatesQueryKey(
  options?: Parameters<(typeof client)['job-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job-templates', '/job-templates', keyArgs] as const
}

export function getJobTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['job-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['job-templates']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['job-templates']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['job-templates']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobTemplatesQueryKey>
  >({
    queryKey: getJobTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['job-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJobTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['job-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['job-templates']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['job-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['job-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['job-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['job-templates']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['job-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['job-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobsQueryKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function getJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsQueryKey>
  >({
    queryKey: getJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getManagedJobTemplatesQueryKey(
  options?: Parameters<(typeof client)['managed-job-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['managed-job-templates', '/managed-job-templates', keyArgs] as const
}

export function getManagedJobTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['managed-job-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getManagedJobTemplatesQueryKey>
  >({
    queryKey: getManagedJobTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['managed-job-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useManagedJobTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManagedJobTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['managed-job-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getManagedJobTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseManagedJobTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getManagedJobTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['managed-job-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getManagedJobTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMetricValuesThingNameMetricNameStartTimeEndTimeQueryKey(
  options: Parameters<
    (typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'metric-values#thingName&metricName&startTime&endTime',
    '/metric-values#thingName&metricName&startTime&endTime',
    keyArgs,
  ] as const
}

export function getMetricValuesThingNameMetricNameStartTimeEndTimeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetricValuesThingNameMetricNameStartTimeEndTimeQueryKey>
  >({
    queryKey: getMetricValuesThingNameMetricNameStartTimeEndTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        'metric-values#thingName&metricName&startTime&endTime'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMetricValuesThingNameMetricNameStartTimeEndTime<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricValuesThingNameMetricNameStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMetricValuesThingNameMetricNameStartTimeEndTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetricValuesThingNameMetricNameStartTimeEndTime<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetricValuesThingNameMetricNameStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMetricValuesThingNameMetricNameStartTimeEndTimeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMitigationactionsActionsQueryKey(
  options?: Parameters<typeof client.mitigationactions.actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mitigationactions', '/mitigationactions/actions', keyArgs] as const
}

export function getMitigationactionsActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mitigationactions.actions.get>>['error'], null>,
>(options?: Parameters<typeof client.mitigationactions.actions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMitigationactionsActionsQueryKey>
  >({
    queryKey: getMitigationactionsActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mitigationactions.actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMitigationactionsActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mitigationactions.actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMitigationactionsActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mitigationactions.actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMitigationactionsActionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMitigationactionsActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mitigationactions.actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMitigationactionsActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mitigationactions.actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMitigationactionsActionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOtaUpdatesQueryKey(options?: Parameters<typeof client.otaUpdates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['otaUpdates', '/otaUpdates', keyArgs] as const
}

export function getOtaUpdatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.otaUpdates.get>>['error'], null>,
>(options?: Parameters<typeof client.otaUpdates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOtaUpdatesQueryKey>
  >({
    queryKey: getOtaUpdatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.otaUpdates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOtaUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.otaUpdates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOtaUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.otaUpdates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOtaUpdatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOtaUpdates<
  TData = Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.otaUpdates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOtaUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.otaUpdates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOtaUpdatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCertificatesOutGoingQueryKey(
  options?: Parameters<(typeof client)['certificates-out-going']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['certificates-out-going', '/certificates-out-going', keyArgs] as const
}

export function getCertificatesOutGoingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['certificates-out-going']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCertificatesOutGoingQueryKey>
  >({
    queryKey: getCertificatesOutGoingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['certificates-out-going'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCertificatesOutGoing<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesOutGoingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['certificates-out-going']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCertificatesOutGoingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCertificatesOutGoing<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificatesOutGoingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['certificates-out-going']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCertificatesOutGoingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPoliciesQueryKey(options?: Parameters<typeof client.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies', keyArgs] as const
}

export function getPoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesQueryKey>
  >({
    queryKey: getPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePolicies<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePolicies<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPolicyPrincipalsXAmznIotPolicyQueryKey(
  options: Parameters<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'policy-principals#x-amzn-iot-policy',
    '/policy-principals#x-amzn-iot-policy',
    keyArgs,
  ] as const
}

export function getPolicyPrincipalsXAmznIotPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPolicyPrincipalsXAmznIotPolicyQueryKey>
  >({
    queryKey: getPolicyPrincipalsXAmznIotPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['policy-principals#x-amzn-iot-policy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePolicyPrincipalsXAmznIotPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPolicyPrincipalsXAmznIotPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPolicyPrincipalsXAmznIotPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePolicyPrincipalsXAmznIotPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPolicyPrincipalsXAmznIotPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPolicyPrincipalsXAmznIotPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPrincipalPoliciesXAmznIotPrincipalQueryKey(
  options: Parameters<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'principal-policies#x-amzn-iot-principal',
    '/principal-policies#x-amzn-iot-principal',
    keyArgs,
  ] as const
}

export function getPrincipalPoliciesXAmznIotPrincipalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalPoliciesXAmznIotPrincipalQueryKey>
  >({
    queryKey: getPrincipalPoliciesXAmznIotPrincipalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['principal-policies#x-amzn-iot-principal'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipalPoliciesXAmznIotPrincipal<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalPoliciesXAmznIotPrincipalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPrincipalPoliciesXAmznIotPrincipalQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrincipalPoliciesXAmznIotPrincipal<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalPoliciesXAmznIotPrincipalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPrincipalPoliciesXAmznIotPrincipalQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPrincipalsThingsXAmznPrincipalQueryKey(
  options: Parameters<(typeof client.principals)['things#x-amzn-principal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['principals', '/principals/things#x-amzn-principal', keyArgs] as const
}

export function getPrincipalsThingsXAmznPrincipalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.principals)['things#x-amzn-principal']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPrincipalsThingsXAmznPrincipalQueryKey>
  >({
    queryKey: getPrincipalsThingsXAmznPrincipalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.principals['things#x-amzn-principal'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePrincipalsThingsXAmznPrincipal<
  TData = Extract<
    Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalsThingsXAmznPrincipalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.principals)['things#x-amzn-principal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPrincipalsThingsXAmznPrincipalQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePrincipalsThingsXAmznPrincipal<
  TData = Extract<
    Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPrincipalsThingsXAmznPrincipalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.principals)['things#x-amzn-principal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPrincipalsThingsXAmznPrincipalQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAuditRelatedResourcesFindingIdQueryKey(
  options: Parameters<(typeof client.audit)['relatedResources#findingId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/relatedResources#findingId', keyArgs] as const
}

export function getAuditRelatedResourcesFindingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.audit)['relatedResources#findingId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuditRelatedResourcesFindingIdQueryKey>
  >({
    queryKey: getAuditRelatedResourcesFindingIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit['relatedResources#findingId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditRelatedResourcesFindingId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditRelatedResourcesFindingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.audit)['relatedResources#findingId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAuditRelatedResourcesFindingIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuditRelatedResourcesFindingId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditRelatedResourcesFindingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.audit)['relatedResources#findingId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAuditRelatedResourcesFindingIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRoleAliasesQueryKey(
  options?: Parameters<(typeof client)['role-aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['role-aliases', '/role-aliases', keyArgs] as const
}

export function getRoleAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['role-aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['role-aliases']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoleAliasesQueryKey>
  >({
    queryKey: getRoleAliasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['role-aliases'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoleAliases<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['role-aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['role-aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['role-aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRoleAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoleAliases<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['role-aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['role-aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoleAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['role-aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRoleAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuditScheduledauditsQueryKey(
  options?: Parameters<typeof client.audit.scheduledaudits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/scheduledaudits', keyArgs] as const
}

export function getAuditScheduledauditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>['error'], null>,
>(options?: Parameters<typeof client.audit.scheduledaudits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuditScheduledauditsQueryKey>
  >({
    queryKey: getAuditScheduledauditsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.audit.scheduledaudits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuditScheduledaudits<
  TData = Extract<
    Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditScheduledauditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audit.scheduledaudits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuditScheduledauditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuditScheduledaudits<
  TData = Extract<
    Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuditScheduledauditsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.audit.scheduledaudits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuditScheduledauditsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSecurityProfilesQueryKey(
  options?: Parameters<(typeof client)['security-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['security-profiles', '/security-profiles', keyArgs] as const
}

export function getSecurityProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-profiles']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['security-profiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityProfilesQueryKey>
  >({
    queryKey: getSecurityProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['security-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-profiles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['security-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecurityProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecurityProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-profiles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['security-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecurityProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSecurityProfilesForTargetSecurityProfileTargetArnQueryKey(
  options: Parameters<
    (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'security-profiles-for-target#securityProfileTargetArn',
    '/security-profiles-for-target#securityProfileTargetArn',
    keyArgs,
  ] as const
}

export function getSecurityProfilesForTargetSecurityProfileTargetArnQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityProfilesForTargetSecurityProfileTargetArnQueryKey>
  >({
    queryKey: getSecurityProfilesForTargetSecurityProfileTargetArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        'security-profiles-for-target#securityProfileTargetArn'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityProfilesForTargetSecurityProfileTargetArn<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesForTargetSecurityProfileTargetArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSecurityProfilesForTargetSecurityProfileTargetArnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecurityProfilesForTargetSecurityProfileTargetArn<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesForTargetSecurityProfileTargetArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSecurityProfilesForTargetSecurityProfileTargetArnQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStreamsQueryKey(options?: Parameters<typeof client.streams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams', keyArgs] as const
}

export function getStreamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(options?: Parameters<typeof client.streams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsQueryKey>
  >({
    queryKey: getStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.streams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStreams<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.streams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStreams<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.streams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStreamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#resourceArn', '/tags#resourceArn', keyArgs] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tags#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPolicyTargetsPolicyNameMutationKey() {
  return ['policy-targets', '/policy-targets/{policyName}', 'POST'] as const
}

export function getPostPolicyTargetsPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['policy-targets']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['policy-targets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['policy-targets']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPolicyTargetsPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['policy-targets'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPolicyTargetsPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['policy-targets']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['policy-targets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['policy-targets']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPolicyTargetsPolicyNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecurityProfilesSecurityProfileNameTargetsQueryKey(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['security-profiles']>['targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'security-profiles',
    '/security-profiles/{securityProfileName}/targets',
    params,
    keyArgs,
  ] as const
}

export function getSecurityProfilesSecurityProfileNameTargetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['security-profiles']>['targets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityProfilesSecurityProfileNameTargetsQueryKey>
  >({
    queryKey: getSecurityProfilesSecurityProfileNameTargetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['security-profiles'](params).targets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityProfilesSecurityProfileNameTargets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesSecurityProfileNameTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['security-profiles']>['targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecurityProfilesSecurityProfileNameTargetsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecurityProfilesSecurityProfileNameTargets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesSecurityProfileNameTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['security-profiles']>['targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecurityProfilesSecurityProfileNameTargetsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThingGroupsQueryKey(
  options?: Parameters<(typeof client)['thing-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['thing-groups', '/thing-groups', keyArgs] as const
}

export function getThingGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['thing-groups']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThingGroupsQueryKey>
  >({
    queryKey: getThingGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['thing-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThingGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['thing-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThingGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['thing-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThingGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThingsThingNameThingGroupsQueryKey(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['thing-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/thing-groups', params, keyArgs] as const
}

export function getThingsThingNameThingGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['thing-groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingsThingNameThingGroupsQueryKey>
  >({
    queryKey: getThingsThingNameThingGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .things(params)
        ['thing-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThingsThingNameThingGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameThingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['thing-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThingsThingNameThingGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingsThingNameThingGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNameThingGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['thing-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingsThingNameThingGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThingsThingNamePrincipalsQueryKey(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['principals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/principals', params, keyArgs] as const
}

export function getThingsThingNamePrincipalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['principals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingsThingNamePrincipalsQueryKey>
  >({
    queryKey: getThingsThingNamePrincipalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .things(params)
        .principals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThingsThingNamePrincipals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNamePrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['principals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThingsThingNamePrincipalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingsThingNamePrincipals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingsThingNamePrincipalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['principals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingsThingNamePrincipalsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThingRegistrationTasksTaskIdReportsReportTypeQueryKey(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options: Parameters<
    ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'thing-registration-tasks',
    '/thing-registration-tasks/{taskId}/reports#reportType',
    params,
    keyArgs,
  ] as const
}

export function getThingRegistrationTasksTaskIdReportsReportTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options: Parameters<
    ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingRegistrationTasksTaskIdReportsReportTypeQueryKey>
  >({
    queryKey: getThingRegistrationTasksTaskIdReportsReportTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['thing-registration-tasks'](params)[
        'reports#reportType'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useThingRegistrationTasksTaskIdReportsReportType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingRegistrationTasksTaskIdReportsReportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getThingRegistrationTasksTaskIdReportsReportTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingRegistrationTasksTaskIdReportsReportType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingRegistrationTasksTaskIdReportsReportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getThingRegistrationTasksTaskIdReportsReportTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThingRegistrationTasksQueryKey(
  options?: Parameters<(typeof client)['thing-registration-tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['thing-registration-tasks', '/thing-registration-tasks', keyArgs] as const
}

export function getThingRegistrationTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['thing-registration-tasks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingRegistrationTasksQueryKey>
  >({
    queryKey: getThingRegistrationTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['thing-registration-tasks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThingRegistrationTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingRegistrationTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['thing-registration-tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThingRegistrationTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThingRegistrationTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingRegistrationTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['thing-registration-tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThingRegistrationTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostThingRegistrationTasksMutationKey() {
  return ['thing-registration-tasks', '/thing-registration-tasks', 'POST'] as const
}

export function getPostThingRegistrationTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-registration-tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['thing-registration-tasks']['post']>[0]
      options?: Parameters<(typeof client)['thing-registration-tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostThingRegistrationTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-registration-tasks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostThingRegistrationTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-registration-tasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['thing-registration-tasks']['post']>[0]
          options?: Parameters<(typeof client)['thing-registration-tasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostThingRegistrationTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getThingTypesQueryKey(
  options?: Parameters<(typeof client)['thing-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['thing-types', '/thing-types', keyArgs] as const
}

export function getThingTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-types']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['thing-types']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['thing-types']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThingTypesQueryKey>
  >({
    queryKey: getThingTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['thing-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThingTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-types']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['thing-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThingTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThingTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['thing-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-types']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['thing-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThingTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getThingsQueryKey(options?: Parameters<typeof client.things.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things', keyArgs] as const
}

export function getThingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.things.get>>['error'], null>,
>(options?: Parameters<typeof client.things.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getThingsQueryKey>
  >({
    queryKey: getThingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.things.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThings<
  TData = Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.things.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getThingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.things.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getThingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseThings<
  TData = Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.things.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getThingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.things.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getThingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostThingsMutationKey() {
  return ['things', '/things', 'POST'] as const
}

export function getPostThingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.things.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.things.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.things.post>[0]
      options?: Parameters<typeof client.things.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostThingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.things.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostThings<
  TError = Exclude<Awaited<ReturnType<typeof client.things.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.things.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.things.post>[0]
          options?: Parameters<typeof client.things.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostThingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBillingGroupsBillingGroupNameThingsQueryKey(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['billing-groups']>['things']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing-groups', '/billing-groups/{billingGroupName}/things', params, keyArgs] as const
}

export function getBillingGroupsBillingGroupNameThingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['billing-groups']>['things']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBillingGroupsBillingGroupNameThingsQueryKey>
  >({
    queryKey: getBillingGroupsBillingGroupNameThingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['billing-groups'](params).things.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBillingGroupsBillingGroupNameThings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingGroupsBillingGroupNameThingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['billing-groups']>['things']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBillingGroupsBillingGroupNameThingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBillingGroupsBillingGroupNameThings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBillingGroupsBillingGroupNameThingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['billing-groups']>['things']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBillingGroupsBillingGroupNameThingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getThingGroupsThingGroupNameThingsQueryKey(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['thing-groups']>['things']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['thing-groups', '/thing-groups/{thingGroupName}/things', params, keyArgs] as const
}

export function getThingGroupsThingGroupNameThingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['thing-groups']>['things']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingGroupsThingGroupNameThingsQueryKey>
  >({
    queryKey: getThingGroupsThingGroupNameThingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['thing-groups'](params).things.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useThingGroupsThingGroupNameThings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingGroupsThingGroupNameThingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['thing-groups']>['things']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getThingGroupsThingGroupNameThingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseThingGroupsThingGroupNameThings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getThingGroupsThingGroupNameThingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['thing-groups']>['things']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getThingGroupsThingGroupNameThingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRulesQueryKey(options?: Parameters<typeof client.rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules', keyArgs] as const
}

export function getRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesQueryKey>
  >({
    queryKey: getRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LoggingLevelQueryKey(
  options?: Parameters<typeof client.v2LoggingLevel.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2LoggingLevel', '/v2LoggingLevel', keyArgs] as const
}

export function getV2LoggingLevelQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>['error'], null>,
>(options?: Parameters<typeof client.v2LoggingLevel.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LoggingLevelQueryKey>
  >({
    queryKey: getV2LoggingLevelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2LoggingLevel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LoggingLevel<
  TData = Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoggingLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2LoggingLevel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LoggingLevelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LoggingLevel<
  TData = Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoggingLevelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2LoggingLevel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LoggingLevelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2LoggingLevelMutationKey() {
  return ['v2LoggingLevel', '/v2LoggingLevel', 'POST'] as const
}

export function getPostV2LoggingLevelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingLevel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2LoggingLevel.post>[0]
      options?: Parameters<typeof client.v2LoggingLevel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoggingLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2LoggingLevel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoggingLevel<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingLevel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2LoggingLevel.post>[0]
          options?: Parameters<typeof client.v2LoggingLevel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoggingLevelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getViolationEventsStartTimeEndTimeQueryKey(
  options: Parameters<(typeof client)['violation-events#startTime&endTime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'violation-events#startTime&endTime',
    '/violation-events#startTime&endTime',
    keyArgs,
  ] as const
}

export function getViolationEventsStartTimeEndTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['violation-events#startTime&endTime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getViolationEventsStartTimeEndTimeQueryKey>
  >({
    queryKey: getViolationEventsStartTimeEndTimeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['violation-events#startTime&endTime'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useViolationEventsStartTimeEndTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViolationEventsStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['violation-events#startTime&endTime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getViolationEventsStartTimeEndTimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseViolationEventsStartTimeEndTime<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViolationEventsStartTimeEndTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['violation-events#startTime&endTime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getViolationEventsStartTimeEndTimeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostViolationsVerificationStateViolationIdMutationKey() {
  return ['violations', '/violations/verification-state/{violationId}', 'POST'] as const
}

export function getPostViolationsVerificationStateViolationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.violations)['verification-state']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.violations)['verification-state']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.violations)['verification-state']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.violations)['verification-state']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.violations)['verification-state']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostViolationsVerificationStateViolationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.violations['verification-state'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostViolationsVerificationStateViolationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.violations)['verification-state']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.violations)['verification-state']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.violations)['verification-state']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.violations)['verification-state']>['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.violations)['verification-state']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostViolationsVerificationStateViolationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCacertificateMutationKey() {
  return ['cacertificate', '/cacertificate', 'POST'] as const
}

export function getPostCacertificateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cacertificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cacertificate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cacertificate.post>[0]
      options?: Parameters<typeof client.cacertificate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCacertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cacertificate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCacertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cacertificate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cacertificate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cacertificate.post>[0]
          options?: Parameters<typeof client.cacertificate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCacertificateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCertificateRegisterMutationKey() {
  return ['certificate', '/certificate/register', 'POST'] as const
}

export function getPostCertificateRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.certificate.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.certificate.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.certificate.register.post>[0]
      options?: Parameters<typeof client.certificate.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCertificateRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.certificate.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCertificateRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.certificate.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.certificate.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.certificate.register.post>[0]
          options?: Parameters<typeof client.certificate.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCertificateRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCertificateRegisterNoCaMutationKey() {
  return ['certificate', '/certificate/register-no-ca', 'POST'] as const
}

export function getPostCertificateRegisterNoCaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.certificate)['register-no-ca']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.certificate)['register-no-ca']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.certificate)['register-no-ca']['post']>[0]
      options?: Parameters<(typeof client.certificate)['register-no-ca']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCertificateRegisterNoCaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.certificate['register-no-ca'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCertificateRegisterNoCa<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.certificate)['register-no-ca']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.certificate)['register-no-ca']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.certificate)['register-no-ca']['post']>[0]
          options?: Parameters<(typeof client.certificate)['register-no-ca']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCertificateRegisterNoCaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRejectCertificateTransferCertificateIdMutationKey() {
  return [
    'reject-certificate-transfer',
    '/reject-certificate-transfer/{certificateId}',
    'PATCH',
  ] as const
}

export function getPatchRejectCertificateTransferCertificateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['reject-certificate-transfer']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRejectCertificateTransferCertificateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reject-certificate-transfer'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchRejectCertificateTransferCertificateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['reject-certificate-transfer']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['reject-certificate-transfer']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRejectCertificateTransferCertificateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutBillingGroupsRemoveThingFromBillingGroupMutationKey() {
  return ['billing-groups', '/billing-groups/removeThingFromBillingGroup', 'PUT'] as const
}

export function getPutBillingGroupsRemoveThingFromBillingGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>[0]
      options?: Parameters<
        (typeof client)['billing-groups']['removeThingFromBillingGroup']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBillingGroupsRemoveThingFromBillingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['billing-groups'].removeThingFromBillingGroup.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutBillingGroupsRemoveThingFromBillingGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['billing-groups']['removeThingFromBillingGroup']['put']
          >[0]
          options?: Parameters<
            (typeof client)['billing-groups']['removeThingFromBillingGroup']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBillingGroupsRemoveThingFromBillingGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutThingGroupsRemoveThingFromThingGroupMutationKey() {
  return ['thing-groups', '/thing-groups/removeThingFromThingGroup', 'PUT'] as const
}

export function getPutThingGroupsRemoveThingFromThingGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>[0]
      options?: Parameters<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutThingGroupsRemoveThingFromThingGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-groups'].removeThingFromThingGroup.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutThingGroupsRemoveThingFromThingGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>[0]
          options?: Parameters<
            (typeof client)['thing-groups']['removeThingFromThingGroup']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutThingGroupsRemoveThingFromThingGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIndicesSearchMutationKey() {
  return ['indices', '/indices/search', 'POST'] as const
}

export function getPostIndicesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indices.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indices.search.post>[0]
      options?: Parameters<typeof client.indices.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndicesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indices.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndicesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indices.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.indices.search.post>[0]
          options?: Parameters<typeof client.indices.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndicesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuditTasksMutationKey() {
  return ['audit', '/audit/tasks', 'POST'] as const
}

export function getPostAuditTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.audit.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.audit.tasks.post>[0]
      options?: Parameters<typeof client.audit.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuditTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuditTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.audit.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.audit.tasks.post>[0]
          options?: Parameters<typeof client.audit.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuditTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutThingRegistrationTasksTaskIdCancelMutationKey() {
  return ['thing-registration-tasks', '/thing-registration-tasks/{taskId}/cancel', 'PUT'] as const
}

export function getPutThingRegistrationTasksTaskIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['thing-registration-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutThingRegistrationTasksTaskIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-registration-tasks'](params).cancel.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutThingRegistrationTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutThingRegistrationTasksTaskIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagsMutationKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function getPostTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tags.post>[0]
          options?: Parameters<typeof client.tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTestAuthorizationMutationKey() {
  return ['test-authorization', '/test-authorization', 'POST'] as const
}

export function getPostTestAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['test-authorization']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['test-authorization']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['test-authorization']['post']>[0]
      options?: Parameters<(typeof client)['test-authorization']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['test-authorization'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestAuthorization<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['test-authorization']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['test-authorization']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['test-authorization']['post']>[0]
          options?: Parameters<(typeof client)['test-authorization']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTestAuthorizationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthorizerAuthorizerNameTestMutationKey() {
  return ['authorizer', '/authorizer/{authorizerName}/test', 'POST'] as const
}

export function getPostAuthorizerAuthorizerNameTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.authorizer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authorizer>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizerAuthorizerNameTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorizer(params).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizerAuthorizerNameTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizer>['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[0]
          options?: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizerAuthorizerNameTestMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUntagMutationKey() {
  return ['untag', '/untag', 'POST'] as const
}

export function getPostUntagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.untag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.untag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.untag.post>[0]
      options?: Parameters<typeof client.untag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUntagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.untag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUntag<
  TError = Exclude<Awaited<ReturnType<typeof client.untag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.untag.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.untag.post>[0]
          options?: Parameters<typeof client.untag.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUntagMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAuditSuppressionsUpdateMutationKey() {
  return ['audit', '/audit/suppressions/update', 'PATCH'] as const
}

export function getPatchAuditSuppressionsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.update.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.update.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.audit.suppressions.update.patch>[0]
      options?: Parameters<typeof client.audit.suppressions.update.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuditSuppressionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.audit.suppressions.update.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuditSuppressionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.update.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.audit.suppressions.update.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.audit.suppressions.update.patch>[0]
          options?: Parameters<typeof client.audit.suppressions.update.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuditSuppressionsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutThingGroupsUpdateThingGroupsForThingMutationKey() {
  return ['thing-groups', '/thing-groups/updateThingGroupsForThing', 'PUT'] as const
}

export function getPutThingGroupsUpdateThingGroupsForThingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>[0]
      options?: Parameters<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutThingGroupsUpdateThingGroupsForThingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['thing-groups'].updateThingGroupsForThing.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutThingGroupsUpdateThingGroupsForThing<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>[0]
          options?: Parameters<
            (typeof client)['thing-groups']['updateThingGroupsForThing']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutThingGroupsUpdateThingGroupsForThingMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSecurityProfileBehaviorsValidateMutationKey() {
  return ['security-profile-behaviors', '/security-profile-behaviors/validate', 'POST'] as const
}

export function getPostSecurityProfileBehaviorsValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['security-profile-behaviors']['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['security-profile-behaviors']['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[0]
      options?: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityProfileBehaviorsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profile-behaviors'].validate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSecurityProfileBehaviorsValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['security-profile-behaviors']['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['security-profile-behaviors']['validate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[0]
          options?: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecurityProfileBehaviorsValidateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
