import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPatchAcceptCertificateTransferCertificateIdKey() {
  return [
    'accept-certificate-transfer',
    '/accept-certificate-transfer/{certificateId}',
    'PATCH',
  ] as const
}

export function usePatchAcceptCertificateTransferCertificateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['accept-certificate-transfer']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAcceptCertificateTransferCertificateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['accept-certificate-transfer']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['accept-certificate-transfer']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['accept-certificate-transfer']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['accept-certificate-transfer'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBillingGroupsAddThingToBillingGroupKey() {
  return ['billing-groups', '/billing-groups/addThingToBillingGroup', 'PUT'] as const
}

export function usePutBillingGroupsAddThingToBillingGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>[0]
      options?: Parameters<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBillingGroupsAddThingToBillingGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>[0]
        options?: Parameters<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['billing-groups']['addThingToBillingGroup']['put']>[0]
            options?: Parameters<
              (typeof client)['billing-groups']['addThingToBillingGroup']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['billing-groups'].addThingToBillingGroup.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutThingGroupsAddThingToThingGroupKey() {
  return ['thing-groups', '/thing-groups/addThingToThingGroup', 'PUT'] as const
}

export function usePutThingGroupsAddThingToThingGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-groups']['addThingToThingGroup']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-groups']['addThingToThingGroup']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[0]
      options?: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutThingGroupsAddThingToThingGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['thing-groups']['addThingToThingGroup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[0]
        options?: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[0]
            options?: Parameters<(typeof client)['thing-groups']['addThingToThingGroup']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-groups'].addThingToThingGroup.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostJobsJobIdTargetsKey() {
  return ['jobs', '/jobs/{jobId}/targets', 'POST'] as const
}

export function usePostJobsJobIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['targets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['targets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJobsJobIdTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['targets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['targets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).targets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTargetPoliciesPolicyNameKey() {
  return ['target-policies', '/target-policies/{policyName}', 'PUT'] as const
}

export function usePutTargetPoliciesPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['target-policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTargetPoliciesPolicyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['target-policies']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['target-policies'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTargetPoliciesPolicyNameKey() {
  return ['target-policies', '/target-policies/{policyName}', 'POST'] as const
}

export function usePostTargetPoliciesPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['target-policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTargetPoliciesPolicyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['target-policies']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['target-policies']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['target-policies'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnKey() {
  return [
    'security-profiles',
    '/security-profiles/{securityProfileName}/targets#securityProfileTargetArn',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['security-profiles'](params)[
          'targets#securityProfileTargetArn'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnKey() {
  return [
    'security-profiles',
    '/security-profiles/{securityProfileName}/targets#securityProfileTargetArn',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArnKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['security-profiles'](params)[
          'targets#securityProfileTargetArn'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutThingsThingNamePrincipalsXAmznPrincipalKey() {
  return ['things', '/things/{thingName}/principals#x-amzn-principal', 'PUT'] as const
}

export function usePutThingsThingNamePrincipalsXAmznPrincipal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>[0]
        options: Parameters<
          ReturnType<typeof client.things>['principals#x-amzn-principal']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutThingsThingNamePrincipalsXAmznPrincipalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.things>['principals#x-amzn-principal']['put']>[0]
        options: Parameters<
          ReturnType<typeof client.things>['principals#x-amzn-principal']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.things>['principals#x-amzn-principal']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.things>['principals#x-amzn-principal']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .things(params)
          ['principals#x-amzn-principal'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteThingsThingNamePrincipalsXAmznPrincipalKey() {
  return ['things', '/things/{thingName}/principals#x-amzn-principal', 'DELETE'] as const
}

export function useDeleteThingsThingNamePrincipalsXAmznPrincipal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteThingsThingNamePrincipalsXAmznPrincipalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.things>['principals#x-amzn-principal']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .things(params)
          ['principals#x-amzn-principal'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAuditMitigationactionsTasksTaskIdCancelKey() {
  return ['audit', '/audit/mitigationactions/tasks/{taskId}/cancel', 'PUT'] as const
}

export function usePutAuditMitigationactionsTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuditMitigationactionsTasksTaskIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.audit.mitigationactions.tasks>['cancel']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.mitigationactions
          .tasks(params)
          .cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAuditTasksTaskIdCancelKey() {
  return ['audit', '/audit/tasks/{taskId}/cancel', 'PUT'] as const
}

export function usePutAuditTasksTaskIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuditTasksTaskIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.audit.tasks>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.tasks(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCancelCertificateTransferCertificateIdKey() {
  return [
    'cancel-certificate-transfer',
    '/cancel-certificate-transfer/{certificateId}',
    'PATCH',
  ] as const
}

export function usePatchCancelCertificateTransferCertificateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['cancel-certificate-transfer']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCancelCertificateTransferCertificateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['cancel-certificate-transfer']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['cancel-certificate-transfer'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDetectMitigationactionsTasksTaskIdCancelKey() {
  return ['detect', '/detect/mitigationactions/tasks/{taskId}/cancel', 'PUT'] as const
}

export function usePutDetectMitigationactionsTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDetectMitigationactionsTasksTaskIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detect.mitigationactions.tasks>['cancel']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.detect.mitigationactions
          .tasks(params)
          .cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutJobsJobIdCancelKey() {
  return ['jobs', '/jobs/{jobId}/cancel', 'PUT'] as const
}

export function usePutJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutJobsJobIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutThingsThingNameJobsJobIdCancelKey() {
  return ['things', '/things/{thingName}/jobs/{jobId}/cancel', 'PUT'] as const
}

export function usePutThingsThingNameJobsJobIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutThingsThingNameJobsJobIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.things>['jobs']>['cancel']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .things(params)
          .jobs(params2)
          .cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDefaultAuthorizerKey() {
  return ['default-authorizer', '/default-authorizer'] as const
}

export function useGetDefaultAuthorizer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['default-authorizer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDefaultAuthorizerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['default-authorizer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDefaultAuthorizer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['default-authorizer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDefaultAuthorizerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['default-authorizer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['default-authorizer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDefaultAuthorizerKey() {
  return ['default-authorizer', '/default-authorizer', 'POST'] as const
}

export function usePostDefaultAuthorizer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['default-authorizer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['default-authorizer']['post']>[0]
      options?: Parameters<(typeof client)['default-authorizer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDefaultAuthorizerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['default-authorizer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['default-authorizer']['post']>[0]
        options?: Parameters<(typeof client)['default-authorizer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['default-authorizer']['post']>[0]
            options?: Parameters<(typeof client)['default-authorizer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['default-authorizer'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDefaultAuthorizerKey() {
  return ['default-authorizer', '/default-authorizer', 'DELETE'] as const
}

export function useDeleteDefaultAuthorizer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['default-authorizer']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['default-authorizer']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['default-authorizer']['delete']>[0]
      options?: Parameters<(typeof client)['default-authorizer']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDefaultAuthorizerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['default-authorizer']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['default-authorizer']['delete']>[0]
        options?: Parameters<(typeof client)['default-authorizer']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['default-authorizer']['delete']>[0]
            options?: Parameters<(typeof client)['default-authorizer']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['default-authorizer'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConfirmdestinationConfirmationTokenKey(
  params: Parameters<typeof client.confirmdestination>[0],
) {
  return ['confirmdestination', '/confirmdestination/{confirmationToken}', params] as const
}

export function useGetConfirmdestinationConfirmationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.confirmdestination>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.confirmdestination>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfirmdestinationConfirmationTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.confirmdestination(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfirmdestinationConfirmationToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.confirmdestination>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.confirmdestination>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfirmdestinationConfirmationTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.confirmdestination>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.confirmdestination(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuditSuppressionsCreateKey() {
  return ['audit', '/audit/suppressions/create', 'POST'] as const
}

export function usePostAuditSuppressionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.suppressions.create.post>[0]
      options?: Parameters<typeof client.audit.suppressions.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditSuppressionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.audit.suppressions.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.suppressions.create.post>[0]
        options?: Parameters<typeof client.audit.suppressions.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.suppressions.create.post>[0]
            options?: Parameters<typeof client.audit.suppressions.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.suppressions.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthorizerAuthorizerNameKey(params: Parameters<typeof client.authorizer>[0]) {
  return ['authorizer', '/authorizer/{authorizerName}', params] as const
}

export function useGetAuthorizerAuthorizerName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.authorizer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizerAuthorizerNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorizer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthorizerAuthorizerName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.authorizer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizerAuthorizerNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorizer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAuthorizerAuthorizerNameKey() {
  return ['authorizer', '/authorizer/{authorizerName}', 'PUT'] as const
}

export function usePutAuthorizerAuthorizerName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.authorizer>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authorizer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.authorizer>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAuthorizerAuthorizerNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authorizer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.authorizer>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.authorizer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.authorizer>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorizer(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthorizerAuthorizerNameKey() {
  return ['authorizer', '/authorizer/{authorizerName}', 'POST'] as const
}

export function usePostAuthorizerAuthorizerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authorizer>['post']>[0]
        options?: Parameters<ReturnType<typeof client.authorizer>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthorizerAuthorizerNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authorizer>['post']>[0]
        options?: Parameters<ReturnType<typeof client.authorizer>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.authorizer>['post']>[0]
            options?: Parameters<ReturnType<typeof client.authorizer>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorizer(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthorizerAuthorizerNameKey() {
  return ['authorizer', '/authorizer/{authorizerName}', 'DELETE'] as const
}

export function useDeleteAuthorizerAuthorizerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.authorizer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.authorizer>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthorizerAuthorizerNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.authorizer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.authorizer>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.authorizer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.authorizer>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorizer(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBillingGroupsBillingGroupNameKey(
  params: Parameters<(typeof client)['billing-groups']>[0],
) {
  return ['billing-groups', '/billing-groups/{billingGroupName}', params] as const
}

export function useGetBillingGroupsBillingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['billing-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsBillingGroupNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['billing-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingGroupsBillingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['billing-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsBillingGroupNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['billing-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBillingGroupsBillingGroupNameKey() {
  return ['billing-groups', '/billing-groups/{billingGroupName}', 'POST'] as const
}

export function usePostBillingGroupsBillingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBillingGroupsBillingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['billing-groups']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['billing-groups'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBillingGroupsBillingGroupNameKey() {
  return ['billing-groups', '/billing-groups/{billingGroupName}', 'DELETE'] as const
}

export function useDeleteBillingGroupsBillingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBillingGroupsBillingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['billing-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['billing-groups'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBillingGroupsBillingGroupNameKey() {
  return ['billing-groups', '/billing-groups/{billingGroupName}', 'PATCH'] as const
}

export function usePatchBillingGroupsBillingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBillingGroupsBillingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['billing-groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['billing-groups'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCertificatesKey(options?: Parameters<typeof client.certificates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['certificates', '/certificates', keyArgs] as const
}

export function useGetCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.certificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCertificatesKey() {
  return ['certificates', '/certificates', 'POST'] as const
}

export function usePostCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.certificates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.certificates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.certificates.post>[0]
      options?: Parameters<typeof client.certificates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.certificates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.certificates.post>[0]
        options?: Parameters<typeof client.certificates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.certificates.post>[0]
            options?: Parameters<typeof client.certificates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.certificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomMetricMetricNameKey(
  params: Parameters<(typeof client)['custom-metric']>[0],
) {
  return ['custom-metric', '/custom-metric/{metricName}', params] as const
}

export function useGetCustomMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['custom-metric']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomMetricMetricNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['custom-metric'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['custom-metric']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomMetricMetricNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['custom-metric'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomMetricMetricNameKey() {
  return ['custom-metric', '/custom-metric/{metricName}', 'POST'] as const
}

export function usePostCustomMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomMetricMetricNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['custom-metric']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['custom-metric'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomMetricMetricNameKey() {
  return ['custom-metric', '/custom-metric/{metricName}', 'DELETE'] as const
}

export function useDeleteCustomMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomMetricMetricNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['custom-metric']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['custom-metric'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCustomMetricMetricNameKey() {
  return ['custom-metric', '/custom-metric/{metricName}', 'PATCH'] as const
}

export function usePatchCustomMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['custom-metric']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCustomMetricMetricNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['custom-metric']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['custom-metric']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['custom-metric'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDimensionsNameKey(params: Parameters<typeof client.dimensions>[0]) {
  return ['dimensions', '/dimensions/{name}', params] as const
}

export function useGetDimensionsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dimensions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDimensionsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dimensions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDimensionsName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dimensions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDimensionsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dimensions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDimensionsNameKey() {
  return ['dimensions', '/dimensions/{name}', 'POST'] as const
}

export function usePostDimensionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dimensions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.dimensions>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDimensionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dimensions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.dimensions>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dimensions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.dimensions>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dimensions(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDimensionsNameKey() {
  return ['dimensions', '/dimensions/{name}', 'DELETE'] as const
}

export function useDeleteDimensionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dimensions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dimensions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDimensionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dimensions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dimensions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dimensions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dimensions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dimensions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDimensionsNameKey() {
  return ['dimensions', '/dimensions/{name}', 'PATCH'] as const
}

export function usePatchDimensionsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dimensions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dimensions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dimensions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dimensions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDimensionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dimensions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dimensions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dimensions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dimensions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dimensions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dimensions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainConfigurationsDomainConfigurationNameKey(
  params: Parameters<typeof client.domainConfigurations>[0],
) {
  return [
    'domainConfigurations',
    '/domainConfigurations/{domainConfigurationName}',
    params,
  ] as const
}

export function useGetDomainConfigurationsDomainConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domainConfigurations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainConfigurationsDomainConfigurationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainConfigurations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainConfigurationsDomainConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.domainConfigurations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainConfigurationsDomainConfigurationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainConfigurations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDomainConfigurationsDomainConfigurationNameKey() {
  return ['domainConfigurations', '/domainConfigurations/{domainConfigurationName}', 'PUT'] as const
}

export function usePutDomainConfigurationsDomainConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomainConfigurationsDomainConfigurationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.domainConfigurations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domainConfigurations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainConfigurationsDomainConfigurationNameKey() {
  return [
    'domainConfigurations',
    '/domainConfigurations/{domainConfigurationName}',
    'POST',
  ] as const
}

export function usePostDomainConfigurationsDomainConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[0]
        options?: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainConfigurationsDomainConfigurationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[0]
        options?: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[0]
            options?: Parameters<ReturnType<typeof client.domainConfigurations>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domainConfigurations(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDomainConfigurationsDomainConfigurationNameKey() {
  return [
    'domainConfigurations',
    '/domainConfigurations/{domainConfigurationName}',
    'DELETE',
  ] as const
}

export function useDeleteDomainConfigurationsDomainConfigurationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domainConfigurations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDomainConfigurationsDomainConfigurationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domainConfigurations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domainConfigurations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .domainConfigurations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDynamicThingGroupsThingGroupNameKey() {
  return ['dynamic-thing-groups', '/dynamic-thing-groups/{thingGroupName}', 'POST'] as const
}

export function usePostDynamicThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dynamic-thing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDynamicThingGroupsThingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dynamic-thing-groups'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDynamicThingGroupsThingGroupNameKey() {
  return ['dynamic-thing-groups', '/dynamic-thing-groups/{thingGroupName}', 'DELETE'] as const
}

export function useDeleteDynamicThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dynamic-thing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDynamicThingGroupsThingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dynamic-thing-groups'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDynamicThingGroupsThingGroupNameKey() {
  return ['dynamic-thing-groups', '/dynamic-thing-groups/{thingGroupName}', 'PATCH'] as const
}

export function usePatchDynamicThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['dynamic-thing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDynamicThingGroupsThingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['dynamic-thing-groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dynamic-thing-groups'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFleetMetricMetricNameKey(
  params: Parameters<(typeof client)['fleet-metric']>[0],
) {
  return ['fleet-metric', '/fleet-metric/{metricName}', params] as const
}

export function useGetFleetMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFleetMetricMetricNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['fleet-metric'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFleetMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFleetMetricMetricNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['fleet-metric'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFleetMetricMetricNameKey() {
  return ['fleet-metric', '/fleet-metric/{metricName}', 'PUT'] as const
}

export function usePutFleetMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFleetMetricMetricNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fleet-metric'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFleetMetricMetricNameKey() {
  return ['fleet-metric', '/fleet-metric/{metricName}', 'DELETE'] as const
}

export function useDeleteFleetMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFleetMetricMetricNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fleet-metric'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFleetMetricMetricNameKey() {
  return ['fleet-metric', '/fleet-metric/{metricName}', 'PATCH'] as const
}

export function usePatchFleetMetricMetricName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fleet-metric']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFleetMetricMetricNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fleet-metric']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['fleet-metric']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fleet-metric'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobsJobIdKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}', params] as const
}

export function useGetJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsJobIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutJobsJobIdKey() {
  return ['jobs', '/jobs/{jobId}', 'PUT'] as const
}

export function usePutJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutJobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteJobsJobIdKey() {
  return ['jobs', '/jobs/{jobId}', 'DELETE'] as const
}

export function useDeleteJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteJobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchJobsJobIdKey() {
  return ['jobs', '/jobs/{jobId}', 'PATCH'] as const
}

export function usePatchJobsJobId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchJobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.jobs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.jobs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.jobs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.jobs(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobTemplatesJobTemplateIdKey(
  params: Parameters<(typeof client)['job-templates']>[0],
) {
  return ['job-templates', '/job-templates/{jobTemplateId}', params] as const
}

export function useGetJobTemplatesJobTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['job-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobTemplatesJobTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['job-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobTemplatesJobTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['job-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobTemplatesJobTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['job-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutJobTemplatesJobTemplateIdKey() {
  return ['job-templates', '/job-templates/{jobTemplateId}', 'PUT'] as const
}

export function usePutJobTemplatesJobTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutJobTemplatesJobTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['job-templates']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['job-templates'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteJobTemplatesJobTemplateIdKey() {
  return ['job-templates', '/job-templates/{jobTemplateId}', 'DELETE'] as const
}

export function useDeleteJobTemplatesJobTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['job-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteJobTemplatesJobTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['job-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['job-templates']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['job-templates'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKeysAndCertificateKey() {
  return ['keys-and-certificate', '/keys-and-certificate', 'POST'] as const
}

export function usePostKeysAndCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['keys-and-certificate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['keys-and-certificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['keys-and-certificate']['post']>[0]
      options?: Parameters<(typeof client)['keys-and-certificate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeysAndCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['keys-and-certificate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['keys-and-certificate']['post']>[0]
        options?: Parameters<(typeof client)['keys-and-certificate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['keys-and-certificate']['post']>[0]
            options?: Parameters<(typeof client)['keys-and-certificate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['keys-and-certificate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMitigationactionsActionsActionNameKey(
  params: Parameters<typeof client.mitigationactions.actions>[0],
) {
  return ['mitigationactions', '/mitigationactions/actions/{actionName}', params] as const
}

export function useGetMitigationactionsActionsActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMitigationactionsActionsActionNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mitigationactions.actions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMitigationactionsActionsActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMitigationactionsActionsActionNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mitigationactions.actions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMitigationactionsActionsActionNameKey() {
  return ['mitigationactions', '/mitigationactions/actions/{actionName}', 'POST'] as const
}

export function usePostMitigationactionsActionsActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMitigationactionsActionsActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[0]
        options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[0]
            options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mitigationactions
          .actions(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMitigationactionsActionsActionNameKey() {
  return ['mitigationactions', '/mitigationactions/actions/{actionName}', 'DELETE'] as const
}

export function useDeleteMitigationactionsActionsActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMitigationactionsActionsActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mitigationactions
          .actions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMitigationactionsActionsActionNameKey() {
  return ['mitigationactions', '/mitigationactions/actions/{actionName}', 'PATCH'] as const
}

export function usePatchMitigationactionsActionsActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mitigationactions.actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMitigationactionsActionsActionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mitigationactions.actions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.mitigationactions.actions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mitigationactions
          .actions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOtaUpdatesOtaUpdateIdKey(params: Parameters<typeof client.otaUpdates>[0]) {
  return ['otaUpdates', '/otaUpdates/{otaUpdateId}', params] as const
}

export function useGetOtaUpdatesOtaUpdateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.otaUpdates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtaUpdatesOtaUpdateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.otaUpdates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOtaUpdatesOtaUpdateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.otaUpdates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtaUpdatesOtaUpdateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.otaUpdates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOtaUpdatesOtaUpdateIdKey() {
  return ['otaUpdates', '/otaUpdates/{otaUpdateId}', 'POST'] as const
}

export function usePostOtaUpdatesOtaUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.otaUpdates>['post']>[0]
        options?: Parameters<ReturnType<typeof client.otaUpdates>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOtaUpdatesOtaUpdateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.otaUpdates>['post']>[0]
        options?: Parameters<ReturnType<typeof client.otaUpdates>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.otaUpdates>['post']>[0]
            options?: Parameters<ReturnType<typeof client.otaUpdates>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.otaUpdates(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOtaUpdatesOtaUpdateIdKey() {
  return ['otaUpdates', '/otaUpdates/{otaUpdateId}', 'DELETE'] as const
}

export function useDeleteOtaUpdatesOtaUpdateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.otaUpdates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOtaUpdatesOtaUpdateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.otaUpdates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.otaUpdates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.otaUpdates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPoliciesPolicyNameKey(params: Parameters<typeof client.policies>[0]) {
  return ['policies', '/policies/{policyName}', params] as const
}

export function useGetPoliciesPolicyName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesPolicyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPoliciesPolicyName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesPolicyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPoliciesPolicyNameKey() {
  return ['policies', '/policies/{policyName}', 'POST'] as const
}

export function usePostPoliciesPolicyName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policies>['post']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPoliciesPolicyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policies>['post']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.policies>['post']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policies(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePoliciesPolicyNameKey() {
  return ['policies', '/policies/{policyName}', 'DELETE'] as const
}

export function useDeletePoliciesPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePoliciesPolicyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPoliciesPolicyNameVersionKey(params: Parameters<typeof client.policies>[0]) {
  return ['policies', '/policies/{policyName}/version', params] as const
}

export function useGetPoliciesPolicyNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policies>['version']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesPolicyNameVersionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies(params).version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPoliciesPolicyNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policies>['version']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesPolicyNameVersionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies(params).version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPoliciesPolicyNameVersionKey() {
  return ['policies', '/policies/{policyName}/version', 'POST'] as const
}

export function usePostPoliciesPolicyNameVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['version']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['version']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policies>['version']['post']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['version']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPoliciesPolicyNameVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policies>['version']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.policies>['version']['post']>[0]
        options?: Parameters<ReturnType<typeof client.policies>['version']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.policies>['version']['post']>[0]
            options?: Parameters<ReturnType<typeof client.policies>['version']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policies(params).version.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProvisioningTemplatesTemplateNameProvisioningClaimKey() {
  return [
    'provisioning-templates',
    '/provisioning-templates/{templateName}/provisioning-claim',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProvisioningTemplatesTemplateNameProvisioningClaimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['provisioning-templates']>['provisioning-claim']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['provisioning-templates'](params)[
          'provisioning-claim'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvisioningTemplatesKey(
  options?: Parameters<(typeof client)['provisioning-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['provisioning-templates', '/provisioning-templates', keyArgs] as const
}

export function useGetProvisioningTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['provisioning-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['provisioning-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvisioningTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['provisioning-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['provisioning-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['provisioning-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProvisioningTemplatesKey() {
  return ['provisioning-templates', '/provisioning-templates', 'POST'] as const
}

export function usePostProvisioningTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['provisioning-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['provisioning-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['provisioning-templates']['post']>[0]
      options?: Parameters<(typeof client)['provisioning-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProvisioningTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['provisioning-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['provisioning-templates']['post']>[0]
        options?: Parameters<(typeof client)['provisioning-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['provisioning-templates']['post']>[0]
            options?: Parameters<(typeof client)['provisioning-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['provisioning-templates'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvisioningTemplatesTemplateNameVersionsKey(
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

export function useGetProvisioningTemplatesTemplateNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['provisioning-templates']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningTemplatesTemplateNameVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['provisioning-templates'](params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvisioningTemplatesTemplateNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['provisioning-templates']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningTemplatesTemplateNameVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['provisioning-templates'](params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProvisioningTemplatesTemplateNameVersionsKey() {
  return [
    'provisioning-templates',
    '/provisioning-templates/{templateName}/versions',
    'POST',
  ] as const
}

export function usePostProvisioningTemplatesTemplateNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProvisioningTemplatesTemplateNameVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['provisioning-templates']>['versions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['provisioning-templates'](params).versions.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoleAliasesRoleAliasKey(
  params: Parameters<(typeof client)['role-aliases']>[0],
) {
  return ['role-aliases', '/role-aliases/{roleAlias}', params] as const
}

export function useGetRoleAliasesRoleAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['role-aliases']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoleAliasesRoleAliasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['role-aliases'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoleAliasesRoleAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['role-aliases']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoleAliasesRoleAliasKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['role-aliases'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRoleAliasesRoleAliasKey() {
  return ['role-aliases', '/role-aliases/{roleAlias}', 'PUT'] as const
}

export function usePutRoleAliasesRoleAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRoleAliasesRoleAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['role-aliases']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['role-aliases'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoleAliasesRoleAliasKey() {
  return ['role-aliases', '/role-aliases/{roleAlias}', 'POST'] as const
}

export function usePostRoleAliasesRoleAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoleAliasesRoleAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['role-aliases']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['role-aliases'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRoleAliasesRoleAliasKey() {
  return ['role-aliases', '/role-aliases/{roleAlias}', 'DELETE'] as const
}

export function useDeleteRoleAliasesRoleAlias<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['role-aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRoleAliasesRoleAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['role-aliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['role-aliases']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['role-aliases'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditScheduledauditsScheduledAuditNameKey(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
) {
  return ['audit', '/audit/scheduledaudits/{scheduledAuditName}', params] as const
}

export function useGetAuditScheduledauditsScheduledAuditName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditScheduledauditsScheduledAuditNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.scheduledaudits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditScheduledauditsScheduledAuditName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditScheduledauditsScheduledAuditNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.scheduledaudits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuditScheduledauditsScheduledAuditNameKey() {
  return ['audit', '/audit/scheduledaudits/{scheduledAuditName}', 'POST'] as const
}

export function usePostAuditScheduledauditsScheduledAuditName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[0]
        options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditScheduledauditsScheduledAuditNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[0]
        options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[0]
            options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit
          .scheduledaudits(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuditScheduledauditsScheduledAuditNameKey() {
  return ['audit', '/audit/scheduledaudits/{scheduledAuditName}', 'DELETE'] as const
}

export function useDeleteAuditScheduledauditsScheduledAuditName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuditScheduledauditsScheduledAuditNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit
          .scheduledaudits(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuditScheduledauditsScheduledAuditNameKey() {
  return ['audit', '/audit/scheduledaudits/{scheduledAuditName}', 'PATCH'] as const
}

export function usePatchAuditScheduledauditsScheduledAuditName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.scheduledaudits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuditScheduledauditsScheduledAuditNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.scheduledaudits>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.audit.scheduledaudits>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit
          .scheduledaudits(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecurityProfilesSecurityProfileNameKey(
  params: Parameters<(typeof client)['security-profiles']>[0],
) {
  return ['security-profiles', '/security-profiles/{securityProfileName}', params] as const
}

export function useGetSecurityProfilesSecurityProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['security-profiles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesSecurityProfileNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-profiles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityProfilesSecurityProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['security-profiles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesSecurityProfileNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-profiles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecurityProfilesSecurityProfileNameKey() {
  return ['security-profiles', '/security-profiles/{securityProfileName}', 'POST'] as const
}

export function usePostSecurityProfilesSecurityProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecurityProfilesSecurityProfileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['security-profiles']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['security-profiles'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSecurityProfilesSecurityProfileNameKey() {
  return ['security-profiles', '/security-profiles/{securityProfileName}', 'DELETE'] as const
}

export function useDeleteSecurityProfilesSecurityProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSecurityProfilesSecurityProfileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['security-profiles']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['security-profiles'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSecurityProfilesSecurityProfileNameKey() {
  return ['security-profiles', '/security-profiles/{securityProfileName}', 'PATCH'] as const
}

export function usePatchSecurityProfilesSecurityProfileName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSecurityProfilesSecurityProfileNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['security-profiles']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['security-profiles'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStreamsStreamIdKey(params: Parameters<typeof client.streams>[0]) {
  return ['streams', '/streams/{streamId}', params] as const
}

export function useGetStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.streams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsStreamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.streams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsStreamIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutStreamsStreamIdKey() {
  return ['streams', '/streams/{streamId}', 'PUT'] as const
}

export function usePutStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.streams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStreamsStreamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.streams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.streams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.streams>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.streams(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStreamsStreamIdKey() {
  return ['streams', '/streams/{streamId}', 'POST'] as const
}

export function usePostStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.streams>['post']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStreamsStreamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.streams>['post']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.streams>['post']>[0]
            options?: Parameters<ReturnType<typeof client.streams>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.streams(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStreamsStreamIdKey() {
  return ['streams', '/streams/{streamId}', 'DELETE'] as const
}

export function useDeleteStreamsStreamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.streams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStreamsStreamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.streams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.streams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.streams>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.streams(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetThingsThingNameKey(params: Parameters<typeof client.things>[0]) {
  return ['things', '/things/{thingName}', params] as const
}

export function useGetThingsThingName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingsThingName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostThingsThingNameKey() {
  return ['things', '/things/{thingName}', 'POST'] as const
}

export function usePostThingsThingName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.things>['post']>[0]
        options?: Parameters<ReturnType<typeof client.things>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostThingsThingNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.things>['post']>[0]
        options?: Parameters<ReturnType<typeof client.things>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.things>['post']>[0]
            options?: Parameters<ReturnType<typeof client.things>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.things(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteThingsThingNameKey() {
  return ['things', '/things/{thingName}', 'DELETE'] as const
}

export function useDeleteThingsThingName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.things>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.things>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteThingsThingNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.things>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.things>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.things>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.things>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.things(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchThingsThingNameKey() {
  return ['things', '/things/{thingName}', 'PATCH'] as const
}

export function usePatchThingsThingName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.things>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.things>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.things>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchThingsThingNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.things>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.things>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.things>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.things>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.things(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetThingGroupsThingGroupNameKey(
  params: Parameters<(typeof client)['thing-groups']>[0],
) {
  return ['thing-groups', '/thing-groups/{thingGroupName}', params] as const
}

export function useGetThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['thing-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingGroupsThingGroupNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['thing-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingGroupsThingGroupNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostThingGroupsThingGroupNameKey() {
  return ['thing-groups', '/thing-groups/{thingGroupName}', 'POST'] as const
}

export function usePostThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostThingGroupsThingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['thing-groups']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-groups'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteThingGroupsThingGroupNameKey() {
  return ['thing-groups', '/thing-groups/{thingGroupName}', 'DELETE'] as const
}

export function useDeleteThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteThingGroupsThingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['thing-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-groups'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchThingGroupsThingGroupNameKey() {
  return ['thing-groups', '/thing-groups/{thingGroupName}', 'PATCH'] as const
}

export function usePatchThingGroupsThingGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchThingGroupsThingGroupNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['thing-groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-groups'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetThingTypesThingTypeNameKey(
  params: Parameters<(typeof client)['thing-types']>[0],
) {
  return ['thing-types', '/thing-types/{thingTypeName}', params] as const
}

export function useGetThingTypesThingTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['thing-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingTypesThingTypeNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingTypesThingTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['thing-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingTypesThingTypeNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostThingTypesThingTypeNameKey() {
  return ['thing-types', '/thing-types/{thingTypeName}', 'POST'] as const
}

export function usePostThingTypesThingTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostThingTypesThingTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['thing-types']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-types'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteThingTypesThingTypeNameKey() {
  return ['thing-types', '/thing-types/{thingTypeName}', 'DELETE'] as const
}

export function useDeleteThingTypesThingTypeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteThingTypesThingTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['thing-types']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-types'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRulesRuleNameKey(params: Parameters<typeof client.rules>[0]) {
  return ['rules', '/rules/{ruleName}', params] as const
}

export function useGetRulesRuleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesRuleNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRulesRuleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesRuleNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRulesRuleNameKey() {
  return ['rules', '/rules/{ruleName}', 'POST'] as const
}

export function usePostRulesRuleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rules>['post']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRulesRuleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rules>['post']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rules>['post']>[0]
            options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRulesRuleNameKey() {
  return ['rules', '/rules/{ruleName}', 'DELETE'] as const
}

export function useDeleteRulesRuleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRulesRuleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRulesRuleNameKey() {
  return ['rules', '/rules/{ruleName}', 'PATCH'] as const
}

export function usePatchRulesRuleName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRulesRuleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.rules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDestinationsKey(options?: Parameters<typeof client.destinations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['destinations', '/destinations', keyArgs] as const
}

export function useGetDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDestinationsKey() {
  return ['destinations', '/destinations', 'POST'] as const
}

export function usePostDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.destinations.post>[0]
      options?: Parameters<typeof client.destinations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.destinations.post>[0]
        options?: Parameters<typeof client.destinations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.destinations.post>[0]
            options?: Parameters<typeof client.destinations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.destinations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDestinationsKey() {
  return ['destinations', '/destinations', 'PATCH'] as const
}

export function usePatchDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.destinations.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.destinations.patch>[0]
      options?: Parameters<typeof client.destinations.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.destinations.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.destinations.patch>[0]
        options?: Parameters<typeof client.destinations.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.destinations.patch>[0]
            options?: Parameters<typeof client.destinations.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.destinations.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditConfigurationKey() {
  return ['audit', '/audit/configuration'] as const
}

export function useGetAuditConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.audit.configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuditConfigurationKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.audit.configuration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.configuration.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.audit.configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuditConfigurationKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.audit.configuration.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAuditConfigurationKey() {
  return ['audit', '/audit/configuration', 'DELETE'] as const
}

export function useDeleteAuditConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.configuration.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.audit.configuration.delete>[0]
      options?: Parameters<typeof client.audit.configuration.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuditConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.audit.configuration.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.audit.configuration.delete>[0]
        options?: Parameters<typeof client.audit.configuration.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.audit.configuration.delete>[0]
            options?: Parameters<typeof client.audit.configuration.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.configuration.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuditConfigurationKey() {
  return ['audit', '/audit/configuration', 'PATCH'] as const
}

export function usePatchAuditConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.configuration.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.configuration.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.configuration.patch>[0]
      options?: Parameters<typeof client.audit.configuration.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuditConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.audit.configuration.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.configuration.patch>[0]
        options?: Parameters<typeof client.audit.configuration.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.configuration.patch>[0]
            options?: Parameters<typeof client.audit.configuration.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.configuration.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuditSuppressionsDeleteKey() {
  return ['audit', '/audit/suppressions/delete', 'POST'] as const
}

export function usePostAuditSuppressionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.suppressions.delete.post>[0]
      options?: Parameters<typeof client.audit.suppressions.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditSuppressionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.audit.suppressions.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.suppressions.delete.post>[0]
        options?: Parameters<typeof client.audit.suppressions.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.suppressions.delete.post>[0]
            options?: Parameters<typeof client.audit.suppressions.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.suppressions.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCacertificateCaCertificateIdKey(
  params: Parameters<typeof client.cacertificate>[0],
) {
  return ['cacertificate', '/cacertificate/{caCertificateId}', params] as const
}

export function useGetCacertificateCaCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cacertificate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCacertificateCaCertificateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cacertificate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCacertificateCaCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.cacertificate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCacertificateCaCertificateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cacertificate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cacertificate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCacertificateCaCertificateIdKey() {
  return ['cacertificate', '/cacertificate/{caCertificateId}', 'PUT'] as const
}

export function usePutCacertificateCaCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cacertificate>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cacertificate>['put']>[0]
        options?: Parameters<ReturnType<typeof client.cacertificate>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCacertificateCaCertificateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cacertificate>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.cacertificate>['put']>[0]
        options?: Parameters<ReturnType<typeof client.cacertificate>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.cacertificate>['put']>[0]
            options?: Parameters<ReturnType<typeof client.cacertificate>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cacertificate(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCacertificateCaCertificateIdKey() {
  return ['cacertificate', '/cacertificate/{caCertificateId}', 'DELETE'] as const
}

export function useDeleteCacertificateCaCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.cacertificate>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.cacertificate>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cacertificate>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCacertificateCaCertificateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.cacertificate>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.cacertificate>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cacertificate(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCertificatesCertificateIdKey(
  params: Parameters<typeof client.certificates>[0],
) {
  return ['certificates', '/certificates/{certificateId}', params] as const
}

export function useGetCertificatesCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificatesCertificateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCertificatesCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificatesCertificateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCertificatesCertificateIdKey() {
  return ['certificates', '/certificates/{certificateId}', 'DELETE'] as const
}

export function useDeleteCertificatesCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certificates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.certificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.certificates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCertificatesCertificateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.certificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.certificates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.certificates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.certificates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.certificates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberKey() {
  return [
    'things',
    '/things/{thingName}/jobs/{jobId}/executionNumber/{executionNumber}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['executionNumber']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteThingsThingNameJobsJobIdExecutionNumberExecutionNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .things(params)
          .jobs(params2)
          .executionNumber(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPoliciesPolicyNameVersionPolicyVersionIdKey(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
) {
  return ['policies', '/policies/{policyName}/version/{policyVersionId}', params, params2] as const
}

export function useGetPoliciesPolicyNameVersionPolicyVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesPolicyNameVersionPolicyVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies(params).version(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPoliciesPolicyNameVersionPolicyVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesPolicyNameVersionPolicyVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies(params).version(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePoliciesPolicyNameVersionPolicyVersionIdKey() {
  return ['policies', '/policies/{policyName}/version/{policyVersionId}', 'DELETE'] as const
}

export function useDeletePoliciesPolicyNameVersionPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePoliciesPolicyNameVersionPolicyVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.policies>['version']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.policies>['version']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .policies(params)
          .version(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPoliciesPolicyNameVersionPolicyVersionIdKey() {
  return ['policies', '/policies/{policyName}/version/{policyVersionId}', 'PATCH'] as const
}

export function usePatchPoliciesPolicyNameVersionPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.policies>[0],
  params2: Parameters<ReturnType<typeof client.policies>['version']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPoliciesPolicyNameVersionPolicyVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.policies>['version']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.policies>['version']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .policies(params)
          .version(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvisioningTemplatesTemplateNameKey(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
) {
  return ['provisioning-templates', '/provisioning-templates/{templateName}', params] as const
}

export function useGetProvisioningTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningTemplatesTemplateNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['provisioning-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvisioningTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningTemplatesTemplateNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['provisioning-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProvisioningTemplatesTemplateNameKey() {
  return ['provisioning-templates', '/provisioning-templates/{templateName}', 'DELETE'] as const
}

export function useDeleteProvisioningTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProvisioningTemplatesTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['provisioning-templates'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProvisioningTemplatesTemplateNameKey() {
  return ['provisioning-templates', '/provisioning-templates/{templateName}', 'PATCH'] as const
}

export function usePatchProvisioningTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProvisioningTemplatesTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['provisioning-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['provisioning-templates']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['provisioning-templates'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvisioningTemplatesTemplateNameVersionsVersionIdKey(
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

export function useGetProvisioningTemplatesTemplateNameVersionsVersionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningTemplatesTemplateNameVersionsVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['provisioning-templates'](params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvisioningTemplatesTemplateNameVersionsVersionId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningTemplatesTemplateNameVersionsVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['provisioning-templates'](params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProvisioningTemplatesTemplateNameVersionsVersionIdKey() {
  return [
    'provisioning-templates',
    '/provisioning-templates/{templateName}/versions/{versionId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client)['provisioning-templates']>[0],
  params2: Parameters<ReturnType<(typeof client)['provisioning-templates']>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProvisioningTemplatesTemplateNameVersionsVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['provisioning-templates']>['versions']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['provisioning-templates']>['versions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['provisioning-templates']>['versions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['provisioning-templates'](params)
          .versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistrationcodeKey() {
  return ['registrationcode', '/registrationcode'] as const
}

export function useGetRegistrationcode<
  TError = Exclude<Awaited<ReturnType<typeof client.registrationcode.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registrationcode.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistrationcodeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registrationcode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistrationcode<
  TError = Exclude<Awaited<ReturnType<typeof client.registrationcode.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registrationcode.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistrationcodeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.registrationcode.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registrationcode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRegistrationcodeKey() {
  return ['registrationcode', '/registrationcode', 'DELETE'] as const
}

export function useDeleteRegistrationcode<
  TError = Exclude<Awaited<ReturnType<typeof client.registrationcode.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.registrationcode.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.registrationcode.delete>[0]
      options?: Parameters<typeof client.registrationcode.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRegistrationcodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.registrationcode.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.registrationcode.delete>[0]
        options?: Parameters<typeof client.registrationcode.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.registrationcode.delete>[0]
            options?: Parameters<typeof client.registrationcode.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.registrationcode.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDestinationsArnKey(params: Parameters<typeof client.destinations>[0]) {
  return ['destinations', '/destinations/{arn}', params] as const
}

export function useGetDestinationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestinationsArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.destinations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestinationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestinationsArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.destinations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDestinationsArnKey() {
  return ['destinations', '/destinations/{arn}', 'DELETE'] as const
}

export function useDeleteDestinationsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDestinationsArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.destinations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2LoggingLevelTargetTypeTargetNameKey() {
  return [
    'v2LoggingLevel#targetType&targetName',
    '/v2LoggingLevel#targetType&targetName',
    'DELETE',
  ] as const
}

export function useDeleteV2LoggingLevelTargetTypeTargetName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[0]
      options: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2LoggingLevelTargetTypeTargetNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[0]
        options: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['v2LoggingLevel#targetType&targetName']['delete']>[0]
            options: Parameters<
              (typeof client)['v2LoggingLevel#targetType&targetName']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v2LoggingLevel#targetType&targetName'].delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostThingTypesThingTypeNameDeprecateKey() {
  return ['thing-types', '/thing-types/{thingTypeName}/deprecate', 'POST'] as const
}

export function usePostThingTypesThingTypeNameDeprecate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostThingTypesThingTypeNameDeprecateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['thing-types']>['deprecate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-types'](params).deprecate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditFindingsFindingIdKey(
  params: Parameters<typeof client.audit.findings>[0],
) {
  return ['audit', '/audit/findings/{findingId}', params] as const
}

export function useGetAuditFindingsFindingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.findings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.findings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditFindingsFindingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.findings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditFindingsFindingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.findings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.findings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditFindingsFindingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.findings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.findings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuditMitigationactionsTasksTaskIdKey(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
) {
  return ['audit', '/audit/mitigationactions/tasks/{taskId}', params] as const
}

export function useGetAuditMitigationactionsTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditMitigationactionsTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.mitigationactions
          .tasks(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditMitigationactionsTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditMitigationactionsTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.mitigationactions
          .tasks(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuditMitigationactionsTasksTaskIdKey() {
  return ['audit', '/audit/mitigationactions/tasks/{taskId}', 'POST'] as const
}

export function usePostAuditMitigationactionsTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.mitigationactions.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditMitigationactionsTasksTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.audit.mitigationactions.tasks>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.mitigationactions
          .tasks(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuditSuppressionsDescribeKey() {
  return ['audit', '/audit/suppressions/describe', 'POST'] as const
}

export function usePostAuditSuppressionsDescribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.describe.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.describe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.suppressions.describe.post>[0]
      options?: Parameters<typeof client.audit.suppressions.describe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditSuppressionsDescribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.audit.suppressions.describe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.suppressions.describe.post>[0]
        options?: Parameters<typeof client.audit.suppressions.describe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.suppressions.describe.post>[0]
            options?: Parameters<typeof client.audit.suppressions.describe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.suppressions.describe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditTasksTaskIdKey(params: Parameters<typeof client.audit.tasks>[0]) {
  return ['audit', '/audit/tasks/{taskId}', params] as const
}

export function useGetAuditTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.audit.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.audit.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.audit.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDetectMitigationactionsTasksTaskIdKey(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
) {
  return ['detect', '/detect/mitigationactions/tasks/{taskId}', params] as const
}

export function useGetDetectMitigationactionsTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectMitigationactionsTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detect.mitigationactions
          .tasks(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectMitigationactionsTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectMitigationactionsTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detect.mitigationactions
          .tasks(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDetectMitigationactionsTasksTaskIdKey() {
  return ['detect', '/detect/mitigationactions/tasks/{taskId}', 'PUT'] as const
}

export function usePutDetectMitigationactionsTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detect.mitigationactions.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDetectMitigationactionsTasksTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.detect.mitigationactions.tasks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detect.mitigationactions
          .tasks(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointKey(options?: Parameters<typeof client.endpoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint', '/endpoint', keyArgs] as const
}

export function useGetEndpoint<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoint.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpoint<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoint.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventConfigurationsKey() {
  return ['event-configurations', '/event-configurations'] as const
}

export function useGetEventConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['event-configurations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventConfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['event-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['event-configurations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventConfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['event-configurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['event-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchEventConfigurationsKey() {
  return ['event-configurations', '/event-configurations', 'PATCH'] as const
}

export function usePatchEventConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['event-configurations']['patch']>[0]
      options?: Parameters<(typeof client)['event-configurations']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEventConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['event-configurations']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['event-configurations']['patch']>[0]
        options?: Parameters<(typeof client)['event-configurations']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['event-configurations']['patch']>[0]
            options?: Parameters<(typeof client)['event-configurations']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['event-configurations'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndicesIndexNameKey(params: Parameters<typeof client.indices>[0]) {
  return ['indices', '/indices/{indexName}', params] as const
}

export function useGetIndicesIndexName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndicesIndexNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndicesIndexName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndicesIndexNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingsThingNameJobsJobIdKey(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/jobs/{jobId}', params, params2, keyArgs] as const
}

export function useGetThingsThingNameJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameJobsJobIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).jobs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingsThingNameJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameJobsJobIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).jobs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManagedJobTemplatesTemplateNameKey(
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

export function useGetManagedJobTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['managed-job-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['managed-job-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagedJobTemplatesTemplateNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['managed-job-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagedJobTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['managed-job-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['managed-job-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagedJobTemplatesTemplateNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['managed-job-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['managed-job-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingRegistrationTasksTaskIdKey(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
) {
  return ['thing-registration-tasks', '/thing-registration-tasks/{taskId}', params] as const
}

export function useGetThingRegistrationTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['thing-registration-tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingRegistrationTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-registration-tasks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingRegistrationTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['thing-registration-tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingRegistrationTasksTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-registration-tasks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRulesRuleNameDisableKey() {
  return ['rules', '/rules/{ruleName}/disable', 'POST'] as const
}

export function usePostRulesRuleNameDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules>['disable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRulesRuleNameDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.rules>['disable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules(params).disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRulesRuleNameEnableKey() {
  return ['rules', '/rules/{ruleName}/enable', 'POST'] as const
}

export function usePostRulesRuleNameEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules>['enable']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRulesRuleNameEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[0]
            options?: Parameters<ReturnType<typeof client.rules>['enable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules(params).enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBehaviorModelTrainingSummariesKey(
  options?: Parameters<(typeof client)['behavior-model-training']['summaries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['behavior-model-training', '/behavior-model-training/summaries', keyArgs] as const
}

export function useGetBehaviorModelTrainingSummaries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['behavior-model-training']['summaries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBehaviorModelTrainingSummariesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['behavior-model-training'].summaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBehaviorModelTrainingSummaries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['behavior-model-training']['summaries']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBehaviorModelTrainingSummariesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['behavior-model-training']['summaries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['behavior-model-training'].summaries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndicesBucketsKey() {
  return ['indices', '/indices/buckets', 'POST'] as const
}

export function usePostIndicesBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.buckets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.indices.buckets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.indices.buckets.post>[0]
      options?: Parameters<typeof client.indices.buckets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndicesBucketsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.indices.buckets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.indices.buckets.post>[0]
        options?: Parameters<typeof client.indices.buckets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.indices.buckets.post>[0]
            options?: Parameters<typeof client.indices.buckets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.indices.buckets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndicesCardinalityKey() {
  return ['indices', '/indices/cardinality', 'POST'] as const
}

export function usePostIndicesCardinality<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.cardinality.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.indices.cardinality.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.indices.cardinality.post>[0]
      options?: Parameters<typeof client.indices.cardinality.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndicesCardinalityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.indices.cardinality.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.indices.cardinality.post>[0]
        options?: Parameters<typeof client.indices.cardinality.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.indices.cardinality.post>[0]
            options?: Parameters<typeof client.indices.cardinality.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.indices.cardinality.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEffectivePoliciesKey() {
  return ['effective-policies', '/effective-policies', 'POST'] as const
}

export function usePostEffectivePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['effective-policies']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['effective-policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['effective-policies']['post']>[0]
      options?: Parameters<(typeof client)['effective-policies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEffectivePoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['effective-policies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['effective-policies']['post']>[0]
        options?: Parameters<(typeof client)['effective-policies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['effective-policies']['post']>[0]
            options?: Parameters<(typeof client)['effective-policies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['effective-policies'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexingConfigKey() {
  return ['indexing', '/indexing/config'] as const
}

export function useGetIndexingConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.indexing.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.indexing.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIndexingConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexing.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexingConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.indexing.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.indexing.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIndexingConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.indexing.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexing.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexingConfigKey() {
  return ['indexing', '/indexing/config', 'POST'] as const
}

export function usePostIndexingConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.indexing.config.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.indexing.config.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.indexing.config.post>[0]
      options?: Parameters<typeof client.indexing.config.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexingConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.indexing.config.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.indexing.config.post>[0]
        options?: Parameters<typeof client.indexing.config.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.indexing.config.post>[0]
            options?: Parameters<typeof client.indexing.config.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexing.config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJobsJobIdJobDocumentKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{jobId}/job-document', params] as const
}

export function useGetJobsJobIdJobDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['job-document']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobIdJobDocumentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params)['job-document'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobIdJobDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['job-document']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobIdJobDocumentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['job-document']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params)['job-document'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLoggingOptionsKey() {
  return ['loggingOptions', '/loggingOptions'] as const
}

export function useGetLoggingOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.loggingOptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.loggingOptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLoggingOptionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loggingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLoggingOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.loggingOptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.loggingOptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLoggingOptionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.loggingOptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.loggingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLoggingOptionsKey() {
  return ['loggingOptions', '/loggingOptions', 'POST'] as const
}

export function usePostLoggingOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.loggingOptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.loggingOptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.loggingOptions.post>[0]
      options?: Parameters<typeof client.loggingOptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLoggingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.loggingOptions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.loggingOptions.post>[0]
        options?: Parameters<typeof client.loggingOptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.loggingOptions.post>[0]
            options?: Parameters<typeof client.loggingOptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.loggingOptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndicesPercentilesKey() {
  return ['indices', '/indices/percentiles', 'POST'] as const
}

export function usePostIndicesPercentiles<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.percentiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.indices.percentiles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.indices.percentiles.post>[0]
      options?: Parameters<typeof client.indices.percentiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndicesPercentilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.indices.percentiles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.indices.percentiles.post>[0]
        options?: Parameters<typeof client.indices.percentiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.indices.percentiles.post>[0]
            options?: Parameters<typeof client.indices.percentiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.indices.percentiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndicesStatisticsKey() {
  return ['indices', '/indices/statistics', 'POST'] as const
}

export function usePostIndicesStatistics<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.statistics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.indices.statistics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.indices.statistics.post>[0]
      options?: Parameters<typeof client.indices.statistics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndicesStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.indices.statistics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.indices.statistics.post>[0]
        options?: Parameters<typeof client.indices.statistics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.indices.statistics.post>[0]
            options?: Parameters<typeof client.indices.statistics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.indices.statistics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LoggingOptionsKey() {
  return ['v2LoggingOptions', '/v2LoggingOptions'] as const
}

export function useGetV2LoggingOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2LoggingOptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2LoggingOptionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2LoggingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LoggingOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2LoggingOptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2LoggingOptionsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2LoggingOptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LoggingOptionsKey() {
  return ['v2LoggingOptions', '/v2LoggingOptions', 'POST'] as const
}

export function usePostV2LoggingOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingOptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2LoggingOptions.post>[0]
      options?: Parameters<typeof client.v2LoggingOptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoggingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2LoggingOptions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2LoggingOptions.post>[0]
        options?: Parameters<typeof client.v2LoggingOptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2LoggingOptions.post>[0]
            options?: Parameters<typeof client.v2LoggingOptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2LoggingOptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActiveViolationsKey(
  options?: Parameters<(typeof client)['active-violations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['active-violations', '/active-violations', keyArgs] as const
}

export function useGetActiveViolations<
  TError = Exclude<Awaited<ReturnType<(typeof client)['active-violations']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['active-violations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActiveViolationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['active-violations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActiveViolations<
  TError = Exclude<Awaited<ReturnType<(typeof client)['active-violations']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['active-violations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActiveViolationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['active-violations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['active-violations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAttachedPoliciesTargetKey() {
  return ['attached-policies', '/attached-policies/{target}', 'POST'] as const
}

export function usePostAttachedPoliciesTarget<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['attached-policies']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['attached-policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['attached-policies']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachedPoliciesTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['attached-policies']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['attached-policies']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attached-policies'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuditFindingsKey() {
  return ['audit', '/audit/findings', 'POST'] as const
}

export function usePostAuditFindings<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.findings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.findings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.findings.post>[0]
      options?: Parameters<typeof client.audit.findings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditFindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.audit.findings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.findings.post>[0]
        options?: Parameters<typeof client.audit.findings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.findings.post>[0]
            options?: Parameters<typeof client.audit.findings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.findings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditMitigationactionsExecutionsTaskIdFindingIdKey(
  options: Parameters<
    (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/mitigationactions/executions#taskId&findingId', keyArgs] as const
}

export function useGetAuditMitigationactionsExecutionsTaskIdFindingId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditMitigationactionsExecutionsTaskIdFindingIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.audit.mitigationactions['executions#taskId&findingId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditMitigationactionsExecutionsTaskIdFindingId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditMitigationactionsExecutionsTaskIdFindingIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.audit.mitigationactions)['executions#taskId&findingId']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.audit.mitigationactions['executions#taskId&findingId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuditMitigationactionsTasksStartTimeEndTimeKey(
  options: Parameters<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/mitigationactions/tasks#startTime&endTime', keyArgs] as const
}

export function useGetAuditMitigationactionsTasksStartTimeEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditMitigationactionsTasksStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.audit.mitigationactions['tasks#startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditMitigationactionsTasksStartTimeEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditMitigationactionsTasksStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.audit.mitigationactions)['tasks#startTime&endTime']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.audit.mitigationactions['tasks#startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuditSuppressionsListKey() {
  return ['audit', '/audit/suppressions/list', 'POST'] as const
}

export function usePostAuditSuppressionsList<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.suppressions.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.suppressions.list.post>[0]
      options?: Parameters<typeof client.audit.suppressions.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditSuppressionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.audit.suppressions.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.suppressions.list.post>[0]
        options?: Parameters<typeof client.audit.suppressions.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.suppressions.list.post>[0]
            options?: Parameters<typeof client.audit.suppressions.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.suppressions.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuditTasksStartTimeEndTimeKey(
  options: Parameters<(typeof client.audit)['tasks#startTime&endTime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/tasks#startTime&endTime', keyArgs] as const
}

export function useGetAuditTasksStartTimeEndTime<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.audit)['tasks#startTime&endTime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditTasksStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['tasks#startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditTasksStartTimeEndTime<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.audit)['tasks#startTime&endTime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditTasksStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['tasks#startTime&endTime']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['tasks#startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthorizersIndexKey(options?: Parameters<typeof client.authorizers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorizers', '/authorizers/', keyArgs] as const
}

export function useGetAuthorizersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authorizers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorizers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthorizersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.authorizers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthorizersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.authorizers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.authorizers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBillingGroupsKey(
  options?: Parameters<(typeof client)['billing-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing-groups', '/billing-groups', keyArgs] as const
}

export function useGetBillingGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['billing-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['billing-groups']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['billing-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['billing-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['billing-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['billing-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['billing-groups']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['billing-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['billing-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['billing-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCacertificatesKey(options?: Parameters<typeof client.cacertificates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cacertificates', '/cacertificates', keyArgs] as const
}

export function useGetCacertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.cacertificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cacertificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCacertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cacertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCacertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.cacertificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cacertificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCacertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cacertificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cacertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCertificatesByCaCaCertificateIdKey(
  params: Parameters<(typeof client)['certificates-by-ca']>[0],
  options?: Parameters<ReturnType<(typeof client)['certificates-by-ca']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['certificates-by-ca', '/certificates-by-ca/{caCertificateId}', params, keyArgs] as const
}

export function useGetCertificatesByCaCaCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['certificates-by-ca']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['certificates-by-ca']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificatesByCaCaCertificateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['certificates-by-ca'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCertificatesByCaCaCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['certificates-by-ca']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['certificates-by-ca']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificatesByCaCaCertificateIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['certificates-by-ca']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['certificates-by-ca'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomMetricsKey(
  options?: Parameters<(typeof client)['custom-metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom-metrics', '/custom-metrics', keyArgs] as const
}

export function useGetCustomMetrics<
  TError = Exclude<Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['custom-metrics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['custom-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomMetrics<
  TError = Exclude<Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['custom-metrics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['custom-metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['custom-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDetectMitigationactionsExecutionsKey(
  options?: Parameters<typeof client.detect.mitigationactions.executions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detect', '/detect/mitigationactions/executions', keyArgs] as const
}

export function useGetDetectMitigationactionsExecutions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.detect.mitigationactions.executions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectMitigationactionsExecutionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detect.mitigationactions.executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectMitigationactionsExecutions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.detect.mitigationactions.executions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectMitigationactionsExecutionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.detect.mitigationactions.executions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detect.mitigationactions.executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDetectMitigationactionsTasksStartTimeEndTimeKey(
  options: Parameters<
    (typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detect', '/detect/mitigationactions/tasks#startTime&endTime', keyArgs] as const
}

export function useGetDetectMitigationactionsTasksStartTimeEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectMitigationactionsTasksStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.detect.mitigationactions['tasks#startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectMitigationactionsTasksStartTimeEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectMitigationactionsTasksStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.detect.mitigationactions)['tasks#startTime&endTime']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.detect.mitigationactions['tasks#startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDimensionsKey(options?: Parameters<typeof client.dimensions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dimensions', '/dimensions', keyArgs] as const
}

export function useGetDimensions<
  TError = Exclude<Awaited<ReturnType<typeof client.dimensions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dimensions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDimensionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dimensions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDimensions<
  TError = Exclude<Awaited<ReturnType<typeof client.dimensions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dimensions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDimensionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dimensions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dimensions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomainConfigurationsKey(
  options?: Parameters<typeof client.domainConfigurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domainConfigurations', '/domainConfigurations', keyArgs] as const
}

export function useGetDomainConfigurations<
  TError = Exclude<Awaited<ReturnType<typeof client.domainConfigurations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domainConfigurations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domainConfigurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.domainConfigurations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainConfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainConfigurations<
  TError = Exclude<Awaited<ReturnType<typeof client.domainConfigurations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domainConfigurations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domainConfigurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.domainConfigurations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domainConfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFleetMetricsKey(
  options?: Parameters<(typeof client)['fleet-metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fleet-metrics', '/fleet-metrics', keyArgs] as const
}

export function useGetFleetMetrics<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['fleet-metrics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFleetMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['fleet-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFleetMetrics<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['fleet-metrics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFleetMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['fleet-metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['fleet-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndicesKey(options?: Parameters<typeof client.indices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indices', '/indices', keyArgs] as const
}

export function useGetIndices<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.indices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndices<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.indices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.indices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJobsJobIdThingsKey(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['things']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs/{jobId}/things', params, keyArgs] as const
}

export function useGetJobsJobIdThings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['things']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobIdThingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).things.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobsJobIdThings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.jobs>['things']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobsJobIdThingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.jobs>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs(params).things.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingsThingNameJobsKey(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/jobs', params, keyArgs] as const
}

export function useGetThingsThingNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingsThingNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJobTemplatesKey(
  options?: Parameters<(typeof client)['job-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job-templates', '/job-templates', keyArgs] as const
}

export function useGetJobTemplates<
  TError = Exclude<Awaited<ReturnType<(typeof client)['job-templates']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['job-templates']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['job-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['job-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['job-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobTemplates<
  TError = Exclude<Awaited<ReturnType<(typeof client)['job-templates']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['job-templates']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['job-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJobTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['job-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['job-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetJobsKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function useGetJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetJobsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetManagedJobTemplatesKey(
  options?: Parameters<(typeof client)['managed-job-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['managed-job-templates', '/managed-job-templates', keyArgs] as const
}

export function useGetManagedJobTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['managed-job-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagedJobTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['managed-job-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetManagedJobTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['managed-job-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetManagedJobTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['managed-job-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['managed-job-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricValuesThingNameMetricNameStartTimeEndTimeKey(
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

export function useGetMetricValuesThingNameMetricNameStartTimeEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricValuesThingNameMetricNameStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['metric-values#thingName&metricName&startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetricValuesThingNameMetricNameStartTimeEndTime<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetricValuesThingNameMetricNameStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['metric-values#thingName&metricName&startTime&endTime']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['metric-values#thingName&metricName&startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMitigationactionsActionsKey(
  options?: Parameters<typeof client.mitigationactions.actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mitigationactions', '/mitigationactions/actions', keyArgs] as const
}

export function useGetMitigationactionsActions<
  TError = Exclude<Awaited<ReturnType<typeof client.mitigationactions.actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mitigationactions.actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMitigationactionsActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mitigationactions.actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMitigationactionsActions<
  TError = Exclude<Awaited<ReturnType<typeof client.mitigationactions.actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mitigationactions.actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMitigationactionsActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.mitigationactions.actions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mitigationactions.actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOtaUpdatesKey(options?: Parameters<typeof client.otaUpdates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['otaUpdates', '/otaUpdates', keyArgs] as const
}

export function useGetOtaUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.otaUpdates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.otaUpdates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtaUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.otaUpdates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOtaUpdates<
  TError = Exclude<Awaited<ReturnType<typeof client.otaUpdates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.otaUpdates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOtaUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.otaUpdates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.otaUpdates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCertificatesOutGoingKey(
  options?: Parameters<(typeof client)['certificates-out-going']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['certificates-out-going', '/certificates-out-going', keyArgs] as const
}

export function useGetCertificatesOutGoing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['certificates-out-going']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificatesOutGoingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['certificates-out-going'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCertificatesOutGoing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['certificates-out-going']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificatesOutGoingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['certificates-out-going']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['certificates-out-going'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPoliciesKey(options?: Parameters<typeof client.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies', keyArgs] as const
}

export function useGetPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.policies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPolicyPrincipalsXAmznIotPolicyKey(
  options: Parameters<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'policy-principals#x-amzn-iot-policy',
    '/policy-principals#x-amzn-iot-policy',
    keyArgs,
  ] as const
}

export function useGetPolicyPrincipalsXAmznIotPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPolicyPrincipalsXAmznIotPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['policy-principals#x-amzn-iot-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPolicyPrincipalsXAmznIotPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPolicyPrincipalsXAmznIotPolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['policy-principals#x-amzn-iot-policy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['policy-principals#x-amzn-iot-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPrincipalPoliciesXAmznIotPrincipalKey(
  options: Parameters<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'principal-policies#x-amzn-iot-principal',
    '/principal-policies#x-amzn-iot-principal',
    keyArgs,
  ] as const
}

export function useGetPrincipalPoliciesXAmznIotPrincipal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalPoliciesXAmznIotPrincipalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['principal-policies#x-amzn-iot-principal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipalPoliciesXAmznIotPrincipal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalPoliciesXAmznIotPrincipalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['principal-policies#x-amzn-iot-principal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['principal-policies#x-amzn-iot-principal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPrincipalsThingsXAmznPrincipalKey(
  options: Parameters<(typeof client.principals)['things#x-amzn-principal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['principals', '/principals/things#x-amzn-principal', keyArgs] as const
}

export function useGetPrincipalsThingsXAmznPrincipal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.principals)['things#x-amzn-principal']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalsThingsXAmznPrincipalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.principals['things#x-amzn-principal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPrincipalsThingsXAmznPrincipal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.principals)['things#x-amzn-principal']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPrincipalsThingsXAmznPrincipalKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.principals)['things#x-amzn-principal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.principals['things#x-amzn-principal'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuditRelatedResourcesFindingIdKey(
  options: Parameters<(typeof client.audit)['relatedResources#findingId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/relatedResources#findingId', keyArgs] as const
}

export function useGetAuditRelatedResourcesFindingId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.audit)['relatedResources#findingId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditRelatedResourcesFindingIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['relatedResources#findingId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditRelatedResourcesFindingId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.audit)['relatedResources#findingId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditRelatedResourcesFindingIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.audit)['relatedResources#findingId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit['relatedResources#findingId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoleAliasesKey(
  options?: Parameters<(typeof client)['role-aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['role-aliases', '/role-aliases', keyArgs] as const
}

export function useGetRoleAliases<
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['role-aliases']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoleAliasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['role-aliases'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoleAliases<
  TError = Exclude<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['role-aliases']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoleAliasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['role-aliases']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['role-aliases'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuditScheduledauditsKey(
  options?: Parameters<typeof client.audit.scheduledaudits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['audit', '/audit/scheduledaudits', keyArgs] as const
}

export function useGetAuditScheduledaudits<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.audit.scheduledaudits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditScheduledauditsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.scheduledaudits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuditScheduledaudits<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.audit.scheduledaudits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuditScheduledauditsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.audit.scheduledaudits.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.audit.scheduledaudits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSecurityProfilesKey(
  options?: Parameters<(typeof client)['security-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['security-profiles', '/security-profiles', keyArgs] as const
}

export function useGetSecurityProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-profiles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['security-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['security-profiles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['security-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['security-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSecurityProfilesForTargetSecurityProfileTargetArnKey(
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

export function useGetSecurityProfilesForTargetSecurityProfileTargetArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesForTargetSecurityProfileTargetArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['security-profiles-for-target#securityProfileTargetArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityProfilesForTargetSecurityProfileTargetArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesForTargetSecurityProfileTargetArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['security-profiles-for-target#securityProfileTargetArn']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['security-profiles-for-target#securityProfileTargetArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStreamsKey(options?: Parameters<typeof client.streams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams', keyArgs] as const
}

export function useGetStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.streams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.streams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStreamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.streams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#resourceArn', '/tags#resourceArn', keyArgs] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tags#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tags#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPolicyTargetsPolicyNameKey() {
  return ['policy-targets', '/policy-targets/{policyName}', 'POST'] as const
}

export function usePostPolicyTargetsPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['policy-targets']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['policy-targets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['policy-targets']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPolicyTargetsPolicyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['policy-targets']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['policy-targets']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['policy-targets'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecurityProfilesSecurityProfileNameTargetsKey(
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

export function useGetSecurityProfilesSecurityProfileNameTargets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['security-profiles']>['targets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesSecurityProfileNameTargetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-profiles'](params).targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityProfilesSecurityProfileNameTargets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['security-profiles']>['targets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesSecurityProfileNameTargetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-profiles'](params).targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingGroupsKey(
  options?: Parameters<(typeof client)['thing-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['thing-groups', '/thing-groups', keyArgs] as const
}

export function useGetThingGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['thing-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['thing-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['thing-groups']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingsThingNameThingGroupsKey(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['thing-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/thing-groups', params, keyArgs] as const
}

export function useGetThingsThingNameThingGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['thing-groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameThingGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params)['thing-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingsThingNameThingGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['thing-groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameThingGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['thing-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params)['thing-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingsThingNamePrincipalsKey(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['principals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/principals', params, keyArgs] as const
}

export function useGetThingsThingNamePrincipals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['principals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNamePrincipalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).principals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingsThingNamePrincipals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['principals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNamePrincipalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['principals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).principals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingRegistrationTasksTaskIdReportsReportTypeKey(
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

export function useGetThingRegistrationTasksTaskIdReportsReportType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingRegistrationTasksTaskIdReportsReportTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['thing-registration-tasks'](params)['reports#reportType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingRegistrationTasksTaskIdReportsReportType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingRegistrationTasksTaskIdReportsReportTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['thing-registration-tasks']>['reports#reportType']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['thing-registration-tasks'](params)['reports#reportType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingRegistrationTasksKey(
  options?: Parameters<(typeof client)['thing-registration-tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['thing-registration-tasks', '/thing-registration-tasks', keyArgs] as const
}

export function useGetThingRegistrationTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['thing-registration-tasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingRegistrationTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-registration-tasks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingRegistrationTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['thing-registration-tasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingRegistrationTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['thing-registration-tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-registration-tasks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostThingRegistrationTasksKey() {
  return ['thing-registration-tasks', '/thing-registration-tasks', 'POST'] as const
}

export function usePostThingRegistrationTasks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['thing-registration-tasks']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-registration-tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['thing-registration-tasks']['post']>[0]
      options?: Parameters<(typeof client)['thing-registration-tasks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostThingRegistrationTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['thing-registration-tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['thing-registration-tasks']['post']>[0]
        options?: Parameters<(typeof client)['thing-registration-tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['thing-registration-tasks']['post']>[0]
            options?: Parameters<(typeof client)['thing-registration-tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-registration-tasks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetThingTypesKey(
  options?: Parameters<(typeof client)['thing-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['thing-types', '/thing-types', keyArgs] as const
}

export function useGetThingTypes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-types']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['thing-types']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['thing-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['thing-types']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingTypes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['thing-types']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['thing-types']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['thing-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['thing-types']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingsKey(options?: Parameters<typeof client.things.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things', keyArgs] as const
}

export function useGetThings<
  TError = Exclude<Awaited<ReturnType<typeof client.things.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.things.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThings<
  TError = Exclude<Awaited<ReturnType<typeof client.things.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.things.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.things.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostThingsKey() {
  return ['things', '/things', 'POST'] as const
}

export function usePostThings<
  TError = Exclude<Awaited<ReturnType<typeof client.things.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.things.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.things.post>[0]
      options?: Parameters<typeof client.things.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostThingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.things.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.things.post>[0]
        options?: Parameters<typeof client.things.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.things.post>[0]
            options?: Parameters<typeof client.things.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.things.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBillingGroupsBillingGroupNameThingsKey(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['billing-groups']>['things']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['billing-groups', '/billing-groups/{billingGroupName}/things', params, keyArgs] as const
}

export function useGetBillingGroupsBillingGroupNameThings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['billing-groups']>['things']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsBillingGroupNameThingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['billing-groups'](params).things.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBillingGroupsBillingGroupNameThings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['billing-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['billing-groups']>['things']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBillingGroupsBillingGroupNameThingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['billing-groups']>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['billing-groups'](params).things.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetThingGroupsThingGroupNameThingsKey(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['thing-groups']>['things']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['thing-groups', '/thing-groups/{thingGroupName}/things', params, keyArgs] as const
}

export function useGetThingGroupsThingGroupNameThings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['thing-groups']>['things']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingGroupsThingGroupNameThingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-groups'](params).things.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingGroupsThingGroupNameThings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['thing-groups']>['things']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingGroupsThingGroupNameThingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['thing-groups']>['things']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['thing-groups'](params).things.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRulesKey(options?: Parameters<typeof client.rules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules', keyArgs] as const
}

export function useGetRules<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRulesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRules<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRulesKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LoggingLevelKey(options?: Parameters<typeof client.v2LoggingLevel.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2LoggingLevel', '/v2LoggingLevel', keyArgs] as const
}

export function useGetV2LoggingLevel<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2LoggingLevel.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LoggingLevelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2LoggingLevel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LoggingLevel<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2LoggingLevel.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LoggingLevelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2LoggingLevel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LoggingLevelKey() {
  return ['v2LoggingLevel', '/v2LoggingLevel', 'POST'] as const
}

export function usePostV2LoggingLevel<
  TError = Exclude<Awaited<ReturnType<typeof client.v2LoggingLevel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2LoggingLevel.post>[0]
      options?: Parameters<typeof client.v2LoggingLevel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LoggingLevelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2LoggingLevel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2LoggingLevel.post>[0]
        options?: Parameters<typeof client.v2LoggingLevel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2LoggingLevel.post>[0]
            options?: Parameters<typeof client.v2LoggingLevel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2LoggingLevel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetViolationEventsStartTimeEndTimeKey(
  options: Parameters<(typeof client)['violation-events#startTime&endTime']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'violation-events#startTime&endTime',
    '/violation-events#startTime&endTime',
    keyArgs,
  ] as const
}

export function useGetViolationEventsStartTimeEndTime<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['violation-events#startTime&endTime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViolationEventsStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['violation-events#startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetViolationEventsStartTimeEndTime<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['violation-events#startTime&endTime']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViolationEventsStartTimeEndTimeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['violation-events#startTime&endTime']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['violation-events#startTime&endTime'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostViolationsVerificationStateViolationIdKey() {
  return ['violations', '/violations/verification-state/{violationId}', 'POST'] as const
}

export function usePostViolationsVerificationStateViolationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.violations)['verification-state']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.violations)['verification-state']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.violations)['verification-state']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.violations)['verification-state']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.violations)['verification-state']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostViolationsVerificationStateViolationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.violations)['verification-state']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.violations)['verification-state']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.violations)['verification-state']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.violations)['verification-state']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.violations)['verification-state']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.violations['verification-state'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCacertificateKey() {
  return ['cacertificate', '/cacertificate', 'POST'] as const
}

export function usePostCacertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.cacertificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cacertificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cacertificate.post>[0]
      options?: Parameters<typeof client.cacertificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCacertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cacertificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cacertificate.post>[0]
        options?: Parameters<typeof client.cacertificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cacertificate.post>[0]
            options?: Parameters<typeof client.cacertificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cacertificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCertificateRegisterKey() {
  return ['certificate', '/certificate/register', 'POST'] as const
}

export function usePostCertificateRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.certificate.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.certificate.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.certificate.register.post>[0]
      options?: Parameters<typeof client.certificate.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCertificateRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.certificate.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.certificate.register.post>[0]
        options?: Parameters<typeof client.certificate.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.certificate.register.post>[0]
            options?: Parameters<typeof client.certificate.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.certificate.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCertificateRegisterNoCaKey() {
  return ['certificate', '/certificate/register-no-ca', 'POST'] as const
}

export function usePostCertificateRegisterNoCa<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.certificate)['register-no-ca']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.certificate)['register-no-ca']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.certificate)['register-no-ca']['post']>[0]
      options?: Parameters<(typeof client.certificate)['register-no-ca']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCertificateRegisterNoCaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.certificate)['register-no-ca']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.certificate)['register-no-ca']['post']>[0]
        options?: Parameters<(typeof client.certificate)['register-no-ca']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.certificate)['register-no-ca']['post']>[0]
            options?: Parameters<(typeof client.certificate)['register-no-ca']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.certificate['register-no-ca'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRejectCertificateTransferCertificateIdKey() {
  return [
    'reject-certificate-transfer',
    '/reject-certificate-transfer/{certificateId}',
    'PATCH',
  ] as const
}

export function usePatchRejectCertificateTransferCertificateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['reject-certificate-transfer']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRejectCertificateTransferCertificateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['reject-certificate-transfer']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['reject-certificate-transfer']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['reject-certificate-transfer'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutBillingGroupsRemoveThingFromBillingGroupKey() {
  return ['billing-groups', '/billing-groups/removeThingFromBillingGroup', 'PUT'] as const
}

export function usePutBillingGroupsRemoveThingFromBillingGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>[0]
      options?: Parameters<
        (typeof client)['billing-groups']['removeThingFromBillingGroup']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBillingGroupsRemoveThingFromBillingGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['billing-groups']['removeThingFromBillingGroup']['put']>[0]
        options?: Parameters<
          (typeof client)['billing-groups']['removeThingFromBillingGroup']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['billing-groups']['removeThingFromBillingGroup']['put']
            >[0]
            options?: Parameters<
              (typeof client)['billing-groups']['removeThingFromBillingGroup']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['billing-groups'].removeThingFromBillingGroup.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutThingGroupsRemoveThingFromThingGroupKey() {
  return ['thing-groups', '/thing-groups/removeThingFromThingGroup', 'PUT'] as const
}

export function usePutThingGroupsRemoveThingFromThingGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>[0]
      options?: Parameters<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutThingGroupsRemoveThingFromThingGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>[0]
        options?: Parameters<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['thing-groups']['removeThingFromThingGroup']['put']>[0]
            options?: Parameters<
              (typeof client)['thing-groups']['removeThingFromThingGroup']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-groups'].removeThingFromThingGroup.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndicesSearchKey() {
  return ['indices', '/indices/search', 'POST'] as const
}

export function usePostIndicesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.indices.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.indices.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.indices.search.post>[0]
      options?: Parameters<typeof client.indices.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndicesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.indices.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.indices.search.post>[0]
        options?: Parameters<typeof client.indices.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.indices.search.post>[0]
            options?: Parameters<typeof client.indices.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.indices.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuditTasksKey() {
  return ['audit', '/audit/tasks', 'POST'] as const
}

export function usePostAuditTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.audit.tasks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.audit.tasks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.tasks.post>[0]
      options?: Parameters<typeof client.audit.tasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuditTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.audit.tasks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.tasks.post>[0]
        options?: Parameters<typeof client.audit.tasks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.tasks.post>[0]
            options?: Parameters<typeof client.audit.tasks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutThingRegistrationTasksTaskIdCancelKey() {
  return ['thing-registration-tasks', '/thing-registration-tasks/{taskId}/cancel', 'PUT'] as const
}

export function usePutThingRegistrationTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['thing-registration-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutThingRegistrationTasksTaskIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['thing-registration-tasks']>['cancel']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-registration-tasks'](params).cancel.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tags.post>[0]
        options?: Parameters<typeof client.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTestAuthorizationKey() {
  return ['test-authorization', '/test-authorization', 'POST'] as const
}

export function usePostTestAuthorization<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['test-authorization']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['test-authorization']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['test-authorization']['post']>[0]
      options?: Parameters<(typeof client)['test-authorization']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestAuthorizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['test-authorization']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['test-authorization']['post']>[0]
        options?: Parameters<(typeof client)['test-authorization']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['test-authorization']['post']>[0]
            options?: Parameters<(typeof client)['test-authorization']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['test-authorization'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthorizerAuthorizerNameTestKey() {
  return ['authorizer', '/authorizer/{authorizerName}/test', 'POST'] as const
}

export function usePostAuthorizerAuthorizerNameTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizer>['test']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthorizerAuthorizerNameTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.authorizer>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[0]
            options?: Parameters<ReturnType<typeof client.authorizer>['test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorizer(params).test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUntagKey() {
  return ['untag', '/untag', 'POST'] as const
}

export function usePostUntag<
  TError = Exclude<Awaited<ReturnType<typeof client.untag.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.untag.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.untag.post>[0]
      options?: Parameters<typeof client.untag.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUntagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.untag.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.untag.post>[0]
        options?: Parameters<typeof client.untag.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.untag.post>[0]
            options?: Parameters<typeof client.untag.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.untag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAuditSuppressionsUpdateKey() {
  return ['audit', '/audit/suppressions/update', 'PATCH'] as const
}

export function usePatchAuditSuppressionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.audit.suppressions.update.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.audit.suppressions.update.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.audit.suppressions.update.patch>[0]
      options?: Parameters<typeof client.audit.suppressions.update.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAuditSuppressionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.audit.suppressions.update.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.audit.suppressions.update.patch>[0]
        options?: Parameters<typeof client.audit.suppressions.update.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.audit.suppressions.update.patch>[0]
            options?: Parameters<typeof client.audit.suppressions.update.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.audit.suppressions.update.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutThingGroupsUpdateThingGroupsForThingKey() {
  return ['thing-groups', '/thing-groups/updateThingGroupsForThing', 'PUT'] as const
}

export function usePutThingGroupsUpdateThingGroupsForThing<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>[0]
      options?: Parameters<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutThingGroupsUpdateThingGroupsForThingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>[0]
        options?: Parameters<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['thing-groups']['updateThingGroupsForThing']['put']>[0]
            options?: Parameters<
              (typeof client)['thing-groups']['updateThingGroupsForThing']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['thing-groups'].updateThingGroupsForThing.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSecurityProfileBehaviorsValidateKey() {
  return ['security-profile-behaviors', '/security-profile-behaviors/validate', 'POST'] as const
}

export function usePostSecurityProfileBehaviorsValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['security-profile-behaviors']['validate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['security-profile-behaviors']['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[0]
      options?: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecurityProfileBehaviorsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['security-profile-behaviors']['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[0]
        options?: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['security-profile-behaviors']['validate']['post']>[0]
            options?: Parameters<
              (typeof client)['security-profile-behaviors']['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['security-profile-behaviors'].validate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
