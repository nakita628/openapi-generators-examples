import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetGameLiftAcceptMatchKey() {
  return ['#X-Amz-Target=GameLift.AcceptMatch'] as const
}

export function getXAmzTargetGameLiftClaimGameServerKey() {
  return ['#X-Amz-Target=GameLift.ClaimGameServer'] as const
}

export function getXAmzTargetGameLiftCreateAliasKey() {
  return ['#X-Amz-Target=GameLift.CreateAlias'] as const
}

export function getXAmzTargetGameLiftCreateBuildKey() {
  return ['#X-Amz-Target=GameLift.CreateBuild'] as const
}

export function getXAmzTargetGameLiftCreateFleetKey() {
  return ['#X-Amz-Target=GameLift.CreateFleet'] as const
}

export function getXAmzTargetGameLiftCreateFleetLocationsKey() {
  return ['#X-Amz-Target=GameLift.CreateFleetLocations'] as const
}

export function getXAmzTargetGameLiftCreateGameServerGroupKey() {
  return ['#X-Amz-Target=GameLift.CreateGameServerGroup'] as const
}

export function getXAmzTargetGameLiftCreateGameSessionKey() {
  return ['#X-Amz-Target=GameLift.CreateGameSession'] as const
}

export function getXAmzTargetGameLiftCreateGameSessionQueueKey() {
  return ['#X-Amz-Target=GameLift.CreateGameSessionQueue'] as const
}

export function getXAmzTargetGameLiftCreateLocationKey() {
  return ['#X-Amz-Target=GameLift.CreateLocation'] as const
}

export function getXAmzTargetGameLiftCreateMatchmakingConfigurationKey() {
  return ['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration'] as const
}

export function getXAmzTargetGameLiftCreateMatchmakingRuleSetKey() {
  return ['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet'] as const
}

export function getXAmzTargetGameLiftCreatePlayerSessionKey() {
  return ['#X-Amz-Target=GameLift.CreatePlayerSession'] as const
}

export function getXAmzTargetGameLiftCreatePlayerSessionsKey() {
  return ['#X-Amz-Target=GameLift.CreatePlayerSessions'] as const
}

export function getXAmzTargetGameLiftCreateScriptKey() {
  return ['#X-Amz-Target=GameLift.CreateScript'] as const
}

export function getXAmzTargetGameLiftCreateVpcPeeringAuthorizationKey() {
  return ['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization'] as const
}

export function getXAmzTargetGameLiftCreateVpcPeeringConnectionKey() {
  return ['#X-Amz-Target=GameLift.CreateVpcPeeringConnection'] as const
}

export function getXAmzTargetGameLiftDeleteAliasKey() {
  return ['#X-Amz-Target=GameLift.DeleteAlias'] as const
}

export function getXAmzTargetGameLiftDeleteBuildKey() {
  return ['#X-Amz-Target=GameLift.DeleteBuild'] as const
}

export function getXAmzTargetGameLiftDeleteFleetKey() {
  return ['#X-Amz-Target=GameLift.DeleteFleet'] as const
}

export function getXAmzTargetGameLiftDeleteFleetLocationsKey() {
  return ['#X-Amz-Target=GameLift.DeleteFleetLocations'] as const
}

export function getXAmzTargetGameLiftDeleteGameServerGroupKey() {
  return ['#X-Amz-Target=GameLift.DeleteGameServerGroup'] as const
}

export function getXAmzTargetGameLiftDeleteGameSessionQueueKey() {
  return ['#X-Amz-Target=GameLift.DeleteGameSessionQueue'] as const
}

export function getXAmzTargetGameLiftDeleteLocationKey() {
  return ['#X-Amz-Target=GameLift.DeleteLocation'] as const
}

export function getXAmzTargetGameLiftDeleteMatchmakingConfigurationKey() {
  return ['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration'] as const
}

export function getXAmzTargetGameLiftDeleteMatchmakingRuleSetKey() {
  return ['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet'] as const
}

export function getXAmzTargetGameLiftDeleteScalingPolicyKey() {
  return ['#X-Amz-Target=GameLift.DeleteScalingPolicy'] as const
}

export function getXAmzTargetGameLiftDeleteScriptKey() {
  return ['#X-Amz-Target=GameLift.DeleteScript'] as const
}

export function getXAmzTargetGameLiftDeleteVpcPeeringAuthorizationKey() {
  return ['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization'] as const
}

export function getXAmzTargetGameLiftDeleteVpcPeeringConnectionKey() {
  return ['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection'] as const
}

export function getXAmzTargetGameLiftDeregisterComputeKey() {
  return ['#X-Amz-Target=GameLift.DeregisterCompute'] as const
}

export function getXAmzTargetGameLiftDeregisterGameServerKey() {
  return ['#X-Amz-Target=GameLift.DeregisterGameServer'] as const
}

export function getXAmzTargetGameLiftDescribeAliasKey() {
  return ['#X-Amz-Target=GameLift.DescribeAlias'] as const
}

export function getXAmzTargetGameLiftDescribeBuildKey() {
  return ['#X-Amz-Target=GameLift.DescribeBuild'] as const
}

export function getXAmzTargetGameLiftDescribeComputeKey() {
  return ['#X-Amz-Target=GameLift.DescribeCompute'] as const
}

export function getXAmzTargetGameLiftDescribeEC2InstanceLimitsKey() {
  return ['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits'] as const
}

export function getXAmzTargetGameLiftDescribeFleetAttributesKey() {
  return ['#X-Amz-Target=GameLift.DescribeFleetAttributes'] as const
}

export function getXAmzTargetGameLiftDescribeFleetCapacityKey() {
  return ['#X-Amz-Target=GameLift.DescribeFleetCapacity'] as const
}

export function getXAmzTargetGameLiftDescribeFleetEventsKey() {
  return ['#X-Amz-Target=GameLift.DescribeFleetEvents'] as const
}

export function getXAmzTargetGameLiftDescribeFleetLocationAttributesKey() {
  return ['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes'] as const
}

export function getXAmzTargetGameLiftDescribeFleetLocationCapacityKey() {
  return ['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity'] as const
}

export function getXAmzTargetGameLiftDescribeFleetLocationUtilizationKey() {
  return ['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization'] as const
}

export function getXAmzTargetGameLiftDescribeFleetPortSettingsKey() {
  return ['#X-Amz-Target=GameLift.DescribeFleetPortSettings'] as const
}

export function getXAmzTargetGameLiftDescribeFleetUtilizationKey() {
  return ['#X-Amz-Target=GameLift.DescribeFleetUtilization'] as const
}

export function getXAmzTargetGameLiftDescribeGameServerKey() {
  return ['#X-Amz-Target=GameLift.DescribeGameServer'] as const
}

export function getXAmzTargetGameLiftDescribeGameServerGroupKey() {
  return ['#X-Amz-Target=GameLift.DescribeGameServerGroup'] as const
}

export function getXAmzTargetGameLiftDescribeGameServerInstancesKey() {
  return ['#X-Amz-Target=GameLift.DescribeGameServerInstances'] as const
}

export function getXAmzTargetGameLiftDescribeGameSessionDetailsKey() {
  return ['#X-Amz-Target=GameLift.DescribeGameSessionDetails'] as const
}

export function getXAmzTargetGameLiftDescribeGameSessionPlacementKey() {
  return ['#X-Amz-Target=GameLift.DescribeGameSessionPlacement'] as const
}

export function getXAmzTargetGameLiftDescribeGameSessionQueuesKey() {
  return ['#X-Amz-Target=GameLift.DescribeGameSessionQueues'] as const
}

export function getXAmzTargetGameLiftDescribeGameSessionsKey() {
  return ['#X-Amz-Target=GameLift.DescribeGameSessions'] as const
}

export function getXAmzTargetGameLiftDescribeInstancesKey() {
  return ['#X-Amz-Target=GameLift.DescribeInstances'] as const
}

export function getXAmzTargetGameLiftDescribeMatchmakingKey() {
  return ['#X-Amz-Target=GameLift.DescribeMatchmaking'] as const
}

export function getXAmzTargetGameLiftDescribeMatchmakingConfigurationsKey() {
  return ['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations'] as const
}

export function getXAmzTargetGameLiftDescribeMatchmakingRuleSetsKey() {
  return ['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets'] as const
}

export function getXAmzTargetGameLiftDescribePlayerSessionsKey() {
  return ['#X-Amz-Target=GameLift.DescribePlayerSessions'] as const
}

export function getXAmzTargetGameLiftDescribeRuntimeConfigurationKey() {
  return ['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration'] as const
}

export function getXAmzTargetGameLiftDescribeScalingPoliciesKey() {
  return ['#X-Amz-Target=GameLift.DescribeScalingPolicies'] as const
}

export function getXAmzTargetGameLiftDescribeScriptKey() {
  return ['#X-Amz-Target=GameLift.DescribeScript'] as const
}

export function getXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsKey() {
  return ['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations'] as const
}

export function getXAmzTargetGameLiftDescribeVpcPeeringConnectionsKey() {
  return ['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections'] as const
}

export function getXAmzTargetGameLiftGetComputeAccessKey() {
  return ['#X-Amz-Target=GameLift.GetComputeAccess'] as const
}

export function getXAmzTargetGameLiftGetComputeAuthTokenKey() {
  return ['#X-Amz-Target=GameLift.GetComputeAuthToken'] as const
}

export function getXAmzTargetGameLiftGetGameSessionLogUrlKey() {
  return ['#X-Amz-Target=GameLift.GetGameSessionLogUrl'] as const
}

export function getXAmzTargetGameLiftGetInstanceAccessKey() {
  return ['#X-Amz-Target=GameLift.GetInstanceAccess'] as const
}

export function getXAmzTargetGameLiftListAliasesKey() {
  return ['#X-Amz-Target=GameLift.ListAliases'] as const
}

export function getXAmzTargetGameLiftListBuildsKey() {
  return ['#X-Amz-Target=GameLift.ListBuilds'] as const
}

export function getXAmzTargetGameLiftListComputeKey() {
  return ['#X-Amz-Target=GameLift.ListCompute'] as const
}

export function getXAmzTargetGameLiftListFleetsKey() {
  return ['#X-Amz-Target=GameLift.ListFleets'] as const
}

export function getXAmzTargetGameLiftListGameServerGroupsKey() {
  return ['#X-Amz-Target=GameLift.ListGameServerGroups'] as const
}

export function getXAmzTargetGameLiftListGameServersKey() {
  return ['#X-Amz-Target=GameLift.ListGameServers'] as const
}

export function getXAmzTargetGameLiftListLocationsKey() {
  return ['#X-Amz-Target=GameLift.ListLocations'] as const
}

export function getXAmzTargetGameLiftListScriptsKey() {
  return ['#X-Amz-Target=GameLift.ListScripts'] as const
}

export function getXAmzTargetGameLiftListTagsForResourceKey() {
  return ['#X-Amz-Target=GameLift.ListTagsForResource'] as const
}

export function getXAmzTargetGameLiftPutScalingPolicyKey() {
  return ['#X-Amz-Target=GameLift.PutScalingPolicy'] as const
}

export function getXAmzTargetGameLiftRegisterComputeKey() {
  return ['#X-Amz-Target=GameLift.RegisterCompute'] as const
}

export function getXAmzTargetGameLiftRegisterGameServerKey() {
  return ['#X-Amz-Target=GameLift.RegisterGameServer'] as const
}

export function getXAmzTargetGameLiftRequestUploadCredentialsKey() {
  return ['#X-Amz-Target=GameLift.RequestUploadCredentials'] as const
}

export function getXAmzTargetGameLiftResolveAliasKey() {
  return ['#X-Amz-Target=GameLift.ResolveAlias'] as const
}

export function getXAmzTargetGameLiftResumeGameServerGroupKey() {
  return ['#X-Amz-Target=GameLift.ResumeGameServerGroup'] as const
}

export function getXAmzTargetGameLiftSearchGameSessionsKey() {
  return ['#X-Amz-Target=GameLift.SearchGameSessions'] as const
}

export function getXAmzTargetGameLiftStartFleetActionsKey() {
  return ['#X-Amz-Target=GameLift.StartFleetActions'] as const
}

export function getXAmzTargetGameLiftStartGameSessionPlacementKey() {
  return ['#X-Amz-Target=GameLift.StartGameSessionPlacement'] as const
}

export function getXAmzTargetGameLiftStartMatchBackfillKey() {
  return ['#X-Amz-Target=GameLift.StartMatchBackfill'] as const
}

export function getXAmzTargetGameLiftStartMatchmakingKey() {
  return ['#X-Amz-Target=GameLift.StartMatchmaking'] as const
}

export function getXAmzTargetGameLiftStopFleetActionsKey() {
  return ['#X-Amz-Target=GameLift.StopFleetActions'] as const
}

export function getXAmzTargetGameLiftStopGameSessionPlacementKey() {
  return ['#X-Amz-Target=GameLift.StopGameSessionPlacement'] as const
}

export function getXAmzTargetGameLiftStopMatchmakingKey() {
  return ['#X-Amz-Target=GameLift.StopMatchmaking'] as const
}

export function getXAmzTargetGameLiftSuspendGameServerGroupKey() {
  return ['#X-Amz-Target=GameLift.SuspendGameServerGroup'] as const
}

export function getXAmzTargetGameLiftTagResourceKey() {
  return ['#X-Amz-Target=GameLift.TagResource'] as const
}

export function getXAmzTargetGameLiftUntagResourceKey() {
  return ['#X-Amz-Target=GameLift.UntagResource'] as const
}

export function getXAmzTargetGameLiftUpdateAliasKey() {
  return ['#X-Amz-Target=GameLift.UpdateAlias'] as const
}

export function getXAmzTargetGameLiftUpdateBuildKey() {
  return ['#X-Amz-Target=GameLift.UpdateBuild'] as const
}

export function getXAmzTargetGameLiftUpdateFleetAttributesKey() {
  return ['#X-Amz-Target=GameLift.UpdateFleetAttributes'] as const
}

export function getXAmzTargetGameLiftUpdateFleetCapacityKey() {
  return ['#X-Amz-Target=GameLift.UpdateFleetCapacity'] as const
}

export function getXAmzTargetGameLiftUpdateFleetPortSettingsKey() {
  return ['#X-Amz-Target=GameLift.UpdateFleetPortSettings'] as const
}

export function getXAmzTargetGameLiftUpdateGameServerKey() {
  return ['#X-Amz-Target=GameLift.UpdateGameServer'] as const
}

export function getXAmzTargetGameLiftUpdateGameServerGroupKey() {
  return ['#X-Amz-Target=GameLift.UpdateGameServerGroup'] as const
}

export function getXAmzTargetGameLiftUpdateGameSessionKey() {
  return ['#X-Amz-Target=GameLift.UpdateGameSession'] as const
}

export function getXAmzTargetGameLiftUpdateGameSessionQueueKey() {
  return ['#X-Amz-Target=GameLift.UpdateGameSessionQueue'] as const
}

export function getXAmzTargetGameLiftUpdateMatchmakingConfigurationKey() {
  return ['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration'] as const
}

export function getXAmzTargetGameLiftUpdateRuntimeConfigurationKey() {
  return ['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration'] as const
}

export function getXAmzTargetGameLiftUpdateScriptKey() {
  return ['#X-Amz-Target=GameLift.UpdateScript'] as const
}

export function getXAmzTargetGameLiftValidateMatchmakingRuleSetKey() {
  return ['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet'] as const
}

export function getPostXAmzTargetGameLiftAcceptMatchMutationKey() {
  return [
    '#X-Amz-Target=GameLift.AcceptMatch',
    '/#X-Amz-Target=GameLift.AcceptMatch',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftAcceptMatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftAcceptMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.AcceptMatch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftAcceptMatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftAcceptMatchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftClaimGameServerMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ClaimGameServer',
    '/#X-Amz-Target=GameLift.ClaimGameServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftClaimGameServerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftClaimGameServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ClaimGameServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftClaimGameServer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftClaimGameServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateAliasMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateAlias',
    '/#X-Amz-Target=GameLift.CreateAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateAlias'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateAliasMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateBuildMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateBuild',
    '/#X-Amz-Target=GameLift.CreateBuild',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateBuildMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateBuildMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateBuild'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateBuild<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateBuildMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateFleetMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateFleet',
    '/#X-Amz-Target=GameLift.CreateFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateFleetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateFleet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateFleet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateFleetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateFleetLocationsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateFleetLocations',
    '/#X-Amz-Target=GameLift.CreateFleetLocations',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateFleetLocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateFleetLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateFleetLocations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateFleetLocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateFleetLocationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateGameServerGroupMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateGameServerGroup',
    '/#X-Amz-Target=GameLift.CreateGameServerGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateGameServerGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateGameServerGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateGameServerGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateGameServerGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateGameSessionMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateGameSession',
    '/#X-Amz-Target=GameLift.CreateGameSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateGameSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateGameSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateGameSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateGameSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateGameSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateGameSessionQueueMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateGameSessionQueue',
    '/#X-Amz-Target=GameLift.CreateGameSessionQueue',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateGameSessionQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateGameSessionQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateGameSessionQueue'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateGameSessionQueue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateGameSessionQueueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateLocationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateLocation',
    '/#X-Amz-Target=GameLift.CreateLocation',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateLocation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateMatchmakingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateMatchmakingConfiguration',
    '/#X-Amz-Target=GameLift.CreateMatchmakingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateMatchmakingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateMatchmakingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.CreateMatchmakingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateMatchmakingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateMatchmakingConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateMatchmakingRuleSetMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateMatchmakingRuleSet',
    '/#X-Amz-Target=GameLift.CreateMatchmakingRuleSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateMatchmakingRuleSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateMatchmakingRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateMatchmakingRuleSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateMatchmakingRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreatePlayerSessionMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreatePlayerSession',
    '/#X-Amz-Target=GameLift.CreatePlayerSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreatePlayerSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreatePlayerSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreatePlayerSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreatePlayerSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreatePlayerSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreatePlayerSessionsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreatePlayerSessions',
    '/#X-Amz-Target=GameLift.CreatePlayerSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreatePlayerSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreatePlayerSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreatePlayerSessions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreatePlayerSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreatePlayerSessionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateScriptMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateScript',
    '/#X-Amz-Target=GameLift.CreateScript',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateScriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateScriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.CreateScript'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateScriptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateVpcPeeringAuthorizationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization',
    '/#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateVpcPeeringAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateVpcPeeringAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateVpcPeeringAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateVpcPeeringAuthorizationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftCreateVpcPeeringConnectionMutationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateVpcPeeringConnection',
    '/#X-Amz-Target=GameLift.CreateVpcPeeringConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftCreateVpcPeeringConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftCreateVpcPeeringConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.CreateVpcPeeringConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftCreateVpcPeeringConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftCreateVpcPeeringConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteAliasMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteAlias',
    '/#X-Amz-Target=GameLift.DeleteAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteAlias'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteAliasMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteBuildMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteBuild',
    '/#X-Amz-Target=GameLift.DeleteBuild',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteBuildMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteBuildMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteBuild'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteBuild<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteBuildMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteFleetMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteFleet',
    '/#X-Amz-Target=GameLift.DeleteFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteFleetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteFleet'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteFleet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteFleetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteFleetLocationsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteFleetLocations',
    '/#X-Amz-Target=GameLift.DeleteFleetLocations',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteFleetLocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteFleetLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteFleetLocations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteFleetLocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteFleetLocationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteGameServerGroupMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteGameServerGroup',
    '/#X-Amz-Target=GameLift.DeleteGameServerGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteGameServerGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteGameServerGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteGameServerGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteGameServerGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteGameSessionQueueMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteGameSessionQueue',
    '/#X-Amz-Target=GameLift.DeleteGameSessionQueue',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteGameSessionQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteGameSessionQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteGameSessionQueue'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteGameSessionQueue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteGameSessionQueueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteLocationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteLocation',
    '/#X-Amz-Target=GameLift.DeleteLocation',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteLocation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteMatchmakingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration',
    '/#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteMatchmakingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteMatchmakingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteMatchmakingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteMatchmakingConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteMatchmakingRuleSetMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet',
    '/#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteMatchmakingRuleSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteMatchmakingRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteMatchmakingRuleSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteMatchmakingRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteScalingPolicy',
    '/#X-Amz-Target=GameLift.DeleteScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteScalingPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteScalingPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteScriptMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteScript',
    '/#X-Amz-Target=GameLift.DeleteScript',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteScriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteScriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeleteScript'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteScriptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteVpcPeeringAuthorizationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization',
    '/#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteVpcPeeringAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteVpcPeeringAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteVpcPeeringAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteVpcPeeringAuthorizationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeleteVpcPeeringConnectionMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteVpcPeeringConnection',
    '/#X-Amz-Target=GameLift.DeleteVpcPeeringConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeleteVpcPeeringConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeleteVpcPeeringConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DeleteVpcPeeringConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeleteVpcPeeringConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeleteVpcPeeringConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeregisterComputeMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeregisterCompute',
    '/#X-Amz-Target=GameLift.DeregisterCompute',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeregisterComputeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeregisterComputeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeregisterCompute'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeregisterCompute<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeregisterComputeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDeregisterGameServerMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DeregisterGameServer',
    '/#X-Amz-Target=GameLift.DeregisterGameServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDeregisterGameServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDeregisterGameServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DeregisterGameServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDeregisterGameServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDeregisterGameServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeAliasMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeAlias',
    '/#X-Amz-Target=GameLift.DescribeAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeAlias'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeAliasMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeBuildMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeBuild',
    '/#X-Amz-Target=GameLift.DescribeBuild',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeBuildMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeBuildMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeBuild'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeBuild<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeBuildMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeComputeMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeCompute',
    '/#X-Amz-Target=GameLift.DescribeCompute',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeComputeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeComputeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeCompute'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeCompute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeComputeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeEC2InstanceLimitsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeEC2InstanceLimits',
    '/#X-Amz-Target=GameLift.DescribeEC2InstanceLimits',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeEC2InstanceLimitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeEC2InstanceLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeEC2InstanceLimits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeEC2InstanceLimitsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeFleetAttributesMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetAttributes',
    '/#X-Amz-Target=GameLift.DescribeFleetAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeFleetAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeFleetAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeFleetAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeFleetAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeFleetAttributesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeFleetCapacityMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetCapacity',
    '/#X-Amz-Target=GameLift.DescribeFleetCapacity',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeFleetCapacityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeFleetCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeFleetCapacity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeFleetCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeFleetCapacityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeFleetEventsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetEvents',
    '/#X-Amz-Target=GameLift.DescribeFleetEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeFleetEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeFleetEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeFleetEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeFleetEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeFleetEventsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeFleetLocationAttributesMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetLocationAttributes',
    '/#X-Amz-Target=GameLift.DescribeFleetLocationAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeFleetLocationAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeFleetLocationAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeFleetLocationAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeFleetLocationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetGameLiftDescribeFleetLocationAttributesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeFleetLocationCapacityMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetLocationCapacity',
    '/#X-Amz-Target=GameLift.DescribeFleetLocationCapacity',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeFleetLocationCapacityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeFleetLocationCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeFleetLocationCapacity'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeFleetLocationCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeFleetLocationCapacityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeFleetLocationUtilizationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetLocationUtilization',
    '/#X-Amz-Target=GameLift.DescribeFleetLocationUtilization',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeFleetLocationUtilizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeFleetLocationUtilizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeFleetLocationUtilization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeFleetLocationUtilization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetGameLiftDescribeFleetLocationUtilizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeFleetPortSettingsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetPortSettings',
    '/#X-Amz-Target=GameLift.DescribeFleetPortSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeFleetPortSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeFleetPortSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeFleetPortSettings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeFleetPortSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeFleetPortSettingsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeFleetUtilizationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetUtilization',
    '/#X-Amz-Target=GameLift.DescribeFleetUtilization',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeFleetUtilizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeFleetUtilizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeFleetUtilization'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeFleetUtilization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeFleetUtilizationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeGameServerMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameServer',
    '/#X-Amz-Target=GameLift.DescribeGameServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeGameServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeGameServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeGameServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeGameServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeGameServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeGameServerGroupMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameServerGroup',
    '/#X-Amz-Target=GameLift.DescribeGameServerGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeGameServerGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeGameServerGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeGameServerGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeGameServerGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeGameServerInstancesMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameServerInstances',
    '/#X-Amz-Target=GameLift.DescribeGameServerInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeGameServerInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeGameServerInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeGameServerInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeGameServerInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeGameServerInstancesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeGameSessionDetailsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameSessionDetails',
    '/#X-Amz-Target=GameLift.DescribeGameSessionDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeGameSessionDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeGameSessionDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeGameSessionDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeGameSessionDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeGameSessionDetailsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeGameSessionPlacementMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameSessionPlacement',
    '/#X-Amz-Target=GameLift.DescribeGameSessionPlacement',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeGameSessionPlacementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeGameSessionPlacementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeGameSessionPlacement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeGameSessionPlacement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeGameSessionPlacementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeGameSessionQueuesMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameSessionQueues',
    '/#X-Amz-Target=GameLift.DescribeGameSessionQueues',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeGameSessionQueuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeGameSessionQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeGameSessionQueues'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeGameSessionQueues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeGameSessionQueuesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeGameSessionsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameSessions',
    '/#X-Amz-Target=GameLift.DescribeGameSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeGameSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeGameSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeGameSessions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeGameSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeGameSessionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeInstancesMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeInstances',
    '/#X-Amz-Target=GameLift.DescribeInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeInstances'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeInstancesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeMatchmakingMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeMatchmaking',
    '/#X-Amz-Target=GameLift.DescribeMatchmaking',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeMatchmakingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeMatchmakingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeMatchmaking'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeMatchmaking<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeMatchmakingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeMatchmakingConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations',
    '/#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeMatchmakingConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeMatchmakingConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeMatchmakingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetGameLiftDescribeMatchmakingConfigurationsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeMatchmakingRuleSetsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets',
    '/#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeMatchmakingRuleSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeMatchmakingRuleSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeMatchmakingRuleSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeMatchmakingRuleSetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribePlayerSessionsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribePlayerSessions',
    '/#X-Amz-Target=GameLift.DescribePlayerSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribePlayerSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribePlayerSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribePlayerSessions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribePlayerSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribePlayerSessionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeRuntimeConfigurationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeRuntimeConfiguration',
    '/#X-Amz-Target=GameLift.DescribeRuntimeConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeRuntimeConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeRuntimeConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeRuntimeConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeRuntimeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeRuntimeConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeScalingPoliciesMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeScalingPolicies',
    '/#X-Amz-Target=GameLift.DescribeScalingPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeScalingPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeScalingPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeScalingPolicies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeScalingPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeScalingPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeScriptMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeScript',
    '/#X-Amz-Target=GameLift.DescribeScript',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeScriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeScriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.DescribeScript'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeScriptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations',
    '/#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeVpcPeeringAuthorizations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftDescribeVpcPeeringConnectionsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeVpcPeeringConnections',
    '/#X-Amz-Target=GameLift.DescribeVpcPeeringConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftDescribeVpcPeeringConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftDescribeVpcPeeringConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.DescribeVpcPeeringConnections'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftDescribeVpcPeeringConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftDescribeVpcPeeringConnectionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftGetComputeAccessMutationKey() {
  return [
    '#X-Amz-Target=GameLift.GetComputeAccess',
    '/#X-Amz-Target=GameLift.GetComputeAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftGetComputeAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftGetComputeAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.GetComputeAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftGetComputeAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftGetComputeAccessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftGetComputeAuthTokenMutationKey() {
  return [
    '#X-Amz-Target=GameLift.GetComputeAuthToken',
    '/#X-Amz-Target=GameLift.GetComputeAuthToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftGetComputeAuthTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftGetComputeAuthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.GetComputeAuthToken'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftGetComputeAuthToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftGetComputeAuthTokenMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftGetGameSessionLogUrlMutationKey() {
  return [
    '#X-Amz-Target=GameLift.GetGameSessionLogUrl',
    '/#X-Amz-Target=GameLift.GetGameSessionLogUrl',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftGetGameSessionLogUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftGetGameSessionLogUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.GetGameSessionLogUrl'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftGetGameSessionLogUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftGetGameSessionLogUrlMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftGetInstanceAccessMutationKey() {
  return [
    '#X-Amz-Target=GameLift.GetInstanceAccess',
    '/#X-Amz-Target=GameLift.GetInstanceAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftGetInstanceAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftGetInstanceAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.GetInstanceAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftGetInstanceAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftGetInstanceAccessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListAliasesMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListAliases',
    '/#X-Amz-Target=GameLift.ListAliases',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListAliases'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListAliases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListAliasesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListBuildsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListBuilds',
    '/#X-Amz-Target=GameLift.ListBuilds',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListBuildsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListBuilds'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListBuilds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListBuildsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListComputeMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListCompute',
    '/#X-Amz-Target=GameLift.ListCompute',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListComputeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListComputeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListCompute'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListCompute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListComputeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListFleetsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListFleets',
    '/#X-Amz-Target=GameLift.ListFleets',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListFleetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListFleetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListFleets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListFleets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListFleetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListGameServerGroupsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListGameServerGroups',
    '/#X-Amz-Target=GameLift.ListGameServerGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListGameServerGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListGameServerGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListGameServerGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListGameServerGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListGameServerGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListGameServersMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListGameServers',
    '/#X-Amz-Target=GameLift.ListGameServers',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListGameServersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListGameServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListGameServers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListGameServers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListGameServersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListLocationsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListLocations',
    '/#X-Amz-Target=GameLift.ListLocations',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListLocations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListLocationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListScriptsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListScripts',
    '/#X-Amz-Target=GameLift.ListScripts',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListScriptsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListScriptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListScripts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListScripts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListScriptsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ListTagsForResource',
    '/#X-Amz-Target=GameLift.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftListTagsForResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftPutScalingPolicyMutationKey() {
  return [
    '#X-Amz-Target=GameLift.PutScalingPolicy',
    '/#X-Amz-Target=GameLift.PutScalingPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftPutScalingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftPutScalingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.PutScalingPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftPutScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftPutScalingPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftRegisterComputeMutationKey() {
  return [
    '#X-Amz-Target=GameLift.RegisterCompute',
    '/#X-Amz-Target=GameLift.RegisterCompute',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftRegisterComputeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftRegisterComputeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.RegisterCompute'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftRegisterCompute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftRegisterComputeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftRegisterGameServerMutationKey() {
  return [
    '#X-Amz-Target=GameLift.RegisterGameServer',
    '/#X-Amz-Target=GameLift.RegisterGameServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftRegisterGameServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftRegisterGameServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.RegisterGameServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftRegisterGameServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftRegisterGameServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftRequestUploadCredentialsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.RequestUploadCredentials',
    '/#X-Amz-Target=GameLift.RequestUploadCredentials',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftRequestUploadCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftRequestUploadCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.RequestUploadCredentials'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftRequestUploadCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftRequestUploadCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftResolveAliasMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ResolveAlias',
    '/#X-Amz-Target=GameLift.ResolveAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftResolveAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftResolveAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ResolveAlias'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftResolveAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftResolveAliasMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftResumeGameServerGroupMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ResumeGameServerGroup',
    '/#X-Amz-Target=GameLift.ResumeGameServerGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftResumeGameServerGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftResumeGameServerGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.ResumeGameServerGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftResumeGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftResumeGameServerGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftSearchGameSessionsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.SearchGameSessions',
    '/#X-Amz-Target=GameLift.SearchGameSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftSearchGameSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftSearchGameSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.SearchGameSessions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftSearchGameSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftSearchGameSessionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftStartFleetActionsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.StartFleetActions',
    '/#X-Amz-Target=GameLift.StartFleetActions',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftStartFleetActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftStartFleetActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.StartFleetActions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftStartFleetActions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftStartFleetActionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftStartGameSessionPlacementMutationKey() {
  return [
    '#X-Amz-Target=GameLift.StartGameSessionPlacement',
    '/#X-Amz-Target=GameLift.StartGameSessionPlacement',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftStartGameSessionPlacementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftStartGameSessionPlacementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.StartGameSessionPlacement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftStartGameSessionPlacement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftStartGameSessionPlacementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftStartMatchBackfillMutationKey() {
  return [
    '#X-Amz-Target=GameLift.StartMatchBackfill',
    '/#X-Amz-Target=GameLift.StartMatchBackfill',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftStartMatchBackfillMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftStartMatchBackfillMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.StartMatchBackfill'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftStartMatchBackfill<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftStartMatchBackfillMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftStartMatchmakingMutationKey() {
  return [
    '#X-Amz-Target=GameLift.StartMatchmaking',
    '/#X-Amz-Target=GameLift.StartMatchmaking',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftStartMatchmakingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftStartMatchmakingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.StartMatchmaking'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftStartMatchmaking<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftStartMatchmakingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftStopFleetActionsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.StopFleetActions',
    '/#X-Amz-Target=GameLift.StopFleetActions',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftStopFleetActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftStopFleetActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.StopFleetActions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftStopFleetActions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftStopFleetActionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftStopGameSessionPlacementMutationKey() {
  return [
    '#X-Amz-Target=GameLift.StopGameSessionPlacement',
    '/#X-Amz-Target=GameLift.StopGameSessionPlacement',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftStopGameSessionPlacementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftStopGameSessionPlacementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.StopGameSessionPlacement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftStopGameSessionPlacement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftStopGameSessionPlacementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftStopMatchmakingMutationKey() {
  return [
    '#X-Amz-Target=GameLift.StopMatchmaking',
    '/#X-Amz-Target=GameLift.StopMatchmaking',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftStopMatchmakingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftStopMatchmakingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.StopMatchmaking'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftStopMatchmaking<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftStopMatchmakingMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftSuspendGameServerGroupMutationKey() {
  return [
    '#X-Amz-Target=GameLift.SuspendGameServerGroup',
    '/#X-Amz-Target=GameLift.SuspendGameServerGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftSuspendGameServerGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftSuspendGameServerGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.SuspendGameServerGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftSuspendGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftSuspendGameServerGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftTagResourceMutationKey() {
  return [
    '#X-Amz-Target=GameLift.TagResource',
    '/#X-Amz-Target=GameLift.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.TagResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftTagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UntagResource',
    '/#X-Amz-Target=GameLift.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateAliasMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateAlias',
    '/#X-Amz-Target=GameLift.UpdateAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateAlias'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateAliasMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateBuildMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateBuild',
    '/#X-Amz-Target=GameLift.UpdateBuild',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateBuildMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateBuildMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateBuild'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateBuild<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateBuildMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateFleetAttributesMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateFleetAttributes',
    '/#X-Amz-Target=GameLift.UpdateFleetAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateFleetAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateFleetAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateFleetAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateFleetAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateFleetAttributesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateFleetCapacityMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateFleetCapacity',
    '/#X-Amz-Target=GameLift.UpdateFleetCapacity',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateFleetCapacityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateFleetCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateFleetCapacity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateFleetCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateFleetCapacityMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateFleetPortSettingsMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateFleetPortSettings',
    '/#X-Amz-Target=GameLift.UpdateFleetPortSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateFleetPortSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateFleetPortSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateFleetPortSettings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateFleetPortSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateFleetPortSettingsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateGameServerMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateGameServer',
    '/#X-Amz-Target=GameLift.UpdateGameServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateGameServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateGameServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateGameServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateGameServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateGameServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateGameServerGroupMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateGameServerGroup',
    '/#X-Amz-Target=GameLift.UpdateGameServerGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateGameServerGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateGameServerGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateGameServerGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateGameServerGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateGameSessionMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateGameSession',
    '/#X-Amz-Target=GameLift.UpdateGameSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateGameSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateGameSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateGameSession'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateGameSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateGameSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateGameSessionQueueMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateGameSessionQueue',
    '/#X-Amz-Target=GameLift.UpdateGameSessionQueue',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateGameSessionQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateGameSessionQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateGameSessionQueue'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateGameSessionQueue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateGameSessionQueueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateMatchmakingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration',
    '/#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateMatchmakingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateMatchmakingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateMatchmakingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateMatchmakingConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateRuntimeConfigurationMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateRuntimeConfiguration',
    '/#X-Amz-Target=GameLift.UpdateRuntimeConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateRuntimeConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateRuntimeConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.UpdateRuntimeConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateRuntimeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateRuntimeConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftUpdateScriptMutationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateScript',
    '/#X-Amz-Target=GameLift.UpdateScript',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftUpdateScriptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftUpdateScriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=GameLift.UpdateScript'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftUpdateScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftUpdateScriptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetGameLiftValidateMatchmakingRuleSetMutationKey() {
  return [
    '#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet',
    '/#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetGameLiftValidateMatchmakingRuleSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetGameLiftValidateMatchmakingRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetGameLiftValidateMatchmakingRuleSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetGameLiftValidateMatchmakingRuleSetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
