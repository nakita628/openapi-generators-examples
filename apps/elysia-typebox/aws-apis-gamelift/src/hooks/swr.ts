import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetGameLiftAcceptMatchKey() {
  return [
    '#X-Amz-Target=GameLift.AcceptMatch',
    '/#X-Amz-Target=GameLift.AcceptMatch',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftAcceptMatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftAcceptMatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.AcceptMatch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.AcceptMatch'].post(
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

export function getPostXAmzTargetGameLiftClaimGameServerKey() {
  return [
    '#X-Amz-Target=GameLift.ClaimGameServer',
    '/#X-Amz-Target=GameLift.ClaimGameServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftClaimGameServer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftClaimGameServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ClaimGameServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ClaimGameServer'].post(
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

export function getPostXAmzTargetGameLiftCreateAliasKey() {
  return [
    '#X-Amz-Target=GameLift.CreateAlias',
    '/#X-Amz-Target=GameLift.CreateAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateAlias']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateAlias'].post(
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

export function getPostXAmzTargetGameLiftCreateBuildKey() {
  return [
    '#X-Amz-Target=GameLift.CreateBuild',
    '/#X-Amz-Target=GameLift.CreateBuild',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateBuild<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateBuildKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateBuild']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateBuild'].post(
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

export function getPostXAmzTargetGameLiftCreateFleetKey() {
  return [
    '#X-Amz-Target=GameLift.CreateFleet',
    '/#X-Amz-Target=GameLift.CreateFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateFleet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateFleet'].post(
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

export function getPostXAmzTargetGameLiftCreateFleetLocationsKey() {
  return [
    '#X-Amz-Target=GameLift.CreateFleetLocations',
    '/#X-Amz-Target=GameLift.CreateFleetLocations',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateFleetLocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateFleetLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateFleetLocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateFleetLocations'].post(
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

export function getPostXAmzTargetGameLiftCreateGameServerGroupKey() {
  return [
    '#X-Amz-Target=GameLift.CreateGameServerGroup',
    '/#X-Amz-Target=GameLift.CreateGameServerGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateGameServerGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateGameServerGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateGameServerGroup'].post(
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

export function getPostXAmzTargetGameLiftCreateGameSessionKey() {
  return [
    '#X-Amz-Target=GameLift.CreateGameSession',
    '/#X-Amz-Target=GameLift.CreateGameSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateGameSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateGameSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateGameSession']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateGameSession'].post(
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

export function getPostXAmzTargetGameLiftCreateGameSessionQueueKey() {
  return [
    '#X-Amz-Target=GameLift.CreateGameSessionQueue',
    '/#X-Amz-Target=GameLift.CreateGameSessionQueue',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateGameSessionQueue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateGameSessionQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateGameSessionQueue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateGameSessionQueue'].post(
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

export function getPostXAmzTargetGameLiftCreateLocationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateLocation',
    '/#X-Amz-Target=GameLift.CreateLocation',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateLocation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateLocation'].post(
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

export function getPostXAmzTargetGameLiftCreateMatchmakingConfigurationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateMatchmakingConfiguration',
    '/#X-Amz-Target=GameLift.CreateMatchmakingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateMatchmakingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateMatchmakingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.CreateMatchmakingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftCreateMatchmakingRuleSetKey() {
  return [
    '#X-Amz-Target=GameLift.CreateMatchmakingRuleSet',
    '/#X-Amz-Target=GameLift.CreateMatchmakingRuleSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateMatchmakingRuleSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateMatchmakingRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateMatchmakingRuleSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.CreateMatchmakingRuleSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftCreatePlayerSessionKey() {
  return [
    '#X-Amz-Target=GameLift.CreatePlayerSession',
    '/#X-Amz-Target=GameLift.CreatePlayerSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreatePlayerSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreatePlayerSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSession']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreatePlayerSession'].post(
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

export function getPostXAmzTargetGameLiftCreatePlayerSessionsKey() {
  return [
    '#X-Amz-Target=GameLift.CreatePlayerSessions',
    '/#X-Amz-Target=GameLift.CreatePlayerSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreatePlayerSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreatePlayerSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreatePlayerSessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreatePlayerSessions'].post(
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

export function getPostXAmzTargetGameLiftCreateScriptKey() {
  return [
    '#X-Amz-Target=GameLift.CreateScript',
    '/#X-Amz-Target=GameLift.CreateScript',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateScriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.CreateScript']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.CreateScript'].post(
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

export function getPostXAmzTargetGameLiftCreateVpcPeeringAuthorizationKey() {
  return [
    '#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization',
    '/#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateVpcPeeringAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateVpcPeeringAuthorizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.CreateVpcPeeringAuthorization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftCreateVpcPeeringConnectionKey() {
  return [
    '#X-Amz-Target=GameLift.CreateVpcPeeringConnection',
    '/#X-Amz-Target=GameLift.CreateVpcPeeringConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftCreateVpcPeeringConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftCreateVpcPeeringConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.CreateVpcPeeringConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.CreateVpcPeeringConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDeleteAliasKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteAlias',
    '/#X-Amz-Target=GameLift.DeleteAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteAlias']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteAlias'].post(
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

export function getPostXAmzTargetGameLiftDeleteBuildKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteBuild',
    '/#X-Amz-Target=GameLift.DeleteBuild',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteBuild<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteBuildKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteBuild']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteBuild'].post(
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

export function getPostXAmzTargetGameLiftDeleteFleetKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteFleet',
    '/#X-Amz-Target=GameLift.DeleteFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteFleet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleet']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteFleet'].post(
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

export function getPostXAmzTargetGameLiftDeleteFleetLocationsKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteFleetLocations',
    '/#X-Amz-Target=GameLift.DeleteFleetLocations',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteFleetLocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteFleetLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteFleetLocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteFleetLocations'].post(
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

export function getPostXAmzTargetGameLiftDeleteGameServerGroupKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteGameServerGroup',
    '/#X-Amz-Target=GameLift.DeleteGameServerGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteGameServerGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteGameServerGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteGameServerGroup'].post(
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

export function getPostXAmzTargetGameLiftDeleteGameSessionQueueKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteGameSessionQueue',
    '/#X-Amz-Target=GameLift.DeleteGameSessionQueue',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteGameSessionQueue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteGameSessionQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteGameSessionQueue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteGameSessionQueue'].post(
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

export function getPostXAmzTargetGameLiftDeleteLocationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteLocation',
    '/#X-Amz-Target=GameLift.DeleteLocation',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteLocation']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteLocation'].post(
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

export function getPostXAmzTargetGameLiftDeleteMatchmakingConfigurationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration',
    '/#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteMatchmakingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteMatchmakingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDeleteMatchmakingRuleSetKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet',
    '/#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteMatchmakingRuleSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteMatchmakingRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDeleteScalingPolicyKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteScalingPolicy',
    '/#X-Amz-Target=GameLift.DeleteScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteScalingPolicy'].post(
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

export function getPostXAmzTargetGameLiftDeleteScriptKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteScript',
    '/#X-Amz-Target=GameLift.DeleteScript',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteScriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeleteScript']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeleteScript'].post(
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

export function getPostXAmzTargetGameLiftDeleteVpcPeeringAuthorizationKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization',
    '/#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteVpcPeeringAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteVpcPeeringAuthorizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDeleteVpcPeeringConnectionKey() {
  return [
    '#X-Amz-Target=GameLift.DeleteVpcPeeringConnection',
    '/#X-Amz-Target=GameLift.DeleteVpcPeeringConnection',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeleteVpcPeeringConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeleteVpcPeeringConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeleteVpcPeeringConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DeleteVpcPeeringConnection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDeregisterComputeKey() {
  return [
    '#X-Amz-Target=GameLift.DeregisterCompute',
    '/#X-Amz-Target=GameLift.DeregisterCompute',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeregisterCompute<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeregisterComputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeregisterCompute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeregisterCompute'].post(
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

export function getPostXAmzTargetGameLiftDeregisterGameServerKey() {
  return [
    '#X-Amz-Target=GameLift.DeregisterGameServer',
    '/#X-Amz-Target=GameLift.DeregisterGameServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDeregisterGameServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDeregisterGameServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DeregisterGameServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DeregisterGameServer'].post(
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

export function getPostXAmzTargetGameLiftDescribeAliasKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeAlias',
    '/#X-Amz-Target=GameLift.DescribeAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeAlias']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeAlias'].post(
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

export function getPostXAmzTargetGameLiftDescribeBuildKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeBuild',
    '/#X-Amz-Target=GameLift.DescribeBuild',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeBuild<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeBuildKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeBuild']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeBuild'].post(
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

export function getPostXAmzTargetGameLiftDescribeComputeKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeCompute',
    '/#X-Amz-Target=GameLift.DescribeCompute',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeCompute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeComputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeCompute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeCompute'].post(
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

export function getPostXAmzTargetGameLiftDescribeEC2InstanceLimitsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeEC2InstanceLimits',
    '/#X-Amz-Target=GameLift.DescribeEC2InstanceLimits',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeEC2InstanceLimits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeEC2InstanceLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeEC2InstanceLimits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeEC2InstanceLimits'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeFleetAttributesKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetAttributes',
    '/#X-Amz-Target=GameLift.DescribeFleetAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeFleetAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeFleetAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeFleetAttributes'].post(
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

export function getPostXAmzTargetGameLiftDescribeFleetCapacityKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetCapacity',
    '/#X-Amz-Target=GameLift.DescribeFleetCapacity',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeFleetCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeFleetCapacityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetCapacity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeFleetCapacity'].post(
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

export function getPostXAmzTargetGameLiftDescribeFleetEventsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetEvents',
    '/#X-Amz-Target=GameLift.DescribeFleetEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeFleetEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeFleetEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeFleetEvents'].post(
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

export function getPostXAmzTargetGameLiftDescribeFleetLocationAttributesKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetLocationAttributes',
    '/#X-Amz-Target=GameLift.DescribeFleetLocationAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeFleetLocationAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeFleetLocationAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeFleetLocationAttributes'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeFleetLocationCapacityKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetLocationCapacity',
    '/#X-Amz-Target=GameLift.DescribeFleetLocationCapacity',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeFleetLocationCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeFleetLocationCapacityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationCapacity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeFleetLocationCapacity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeFleetLocationUtilizationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetLocationUtilization',
    '/#X-Amz-Target=GameLift.DescribeFleetLocationUtilization',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeFleetLocationUtilization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeFleetLocationUtilizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetLocationUtilization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeFleetLocationUtilization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeFleetPortSettingsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetPortSettings',
    '/#X-Amz-Target=GameLift.DescribeFleetPortSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeFleetPortSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeFleetPortSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetPortSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeFleetPortSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeFleetUtilizationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeFleetUtilization',
    '/#X-Amz-Target=GameLift.DescribeFleetUtilization',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeFleetUtilization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeFleetUtilizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeFleetUtilization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeFleetUtilization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeGameServerKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameServer',
    '/#X-Amz-Target=GameLift.DescribeGameServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeGameServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeGameServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']>[1]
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeGameServer'].post(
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

export function getPostXAmzTargetGameLiftDescribeGameServerGroupKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameServerGroup',
    '/#X-Amz-Target=GameLift.DescribeGameServerGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeGameServerGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeGameServerGroup'].post(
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

export function getPostXAmzTargetGameLiftDescribeGameServerInstancesKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameServerInstances',
    '/#X-Amz-Target=GameLift.DescribeGameServerInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeGameServerInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeGameServerInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameServerInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeGameServerInstances'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeGameSessionDetailsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameSessionDetails',
    '/#X-Amz-Target=GameLift.DescribeGameSessionDetails',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeGameSessionDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeGameSessionDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeGameSessionDetails'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeGameSessionPlacementKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameSessionPlacement',
    '/#X-Amz-Target=GameLift.DescribeGameSessionPlacement',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeGameSessionPlacement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeGameSessionPlacementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionPlacement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeGameSessionPlacement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeGameSessionQueuesKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameSessionQueues',
    '/#X-Amz-Target=GameLift.DescribeGameSessionQueues',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeGameSessionQueues<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeGameSessionQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessionQueues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeGameSessionQueues'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeGameSessionsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeGameSessions',
    '/#X-Amz-Target=GameLift.DescribeGameSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeGameSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeGameSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeGameSessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeGameSessions'].post(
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

export function getPostXAmzTargetGameLiftDescribeInstancesKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeInstances',
    '/#X-Amz-Target=GameLift.DescribeInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeInstances'].post(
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

export function getPostXAmzTargetGameLiftDescribeMatchmakingKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeMatchmaking',
    '/#X-Amz-Target=GameLift.DescribeMatchmaking',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeMatchmaking<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeMatchmakingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmaking']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeMatchmaking'].post(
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

export function getPostXAmzTargetGameLiftDescribeMatchmakingConfigurationsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations',
    '/#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeMatchmakingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeMatchmakingConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeMatchmakingConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeMatchmakingRuleSetsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets',
    '/#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeMatchmakingRuleSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeMatchmakingRuleSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribePlayerSessionsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribePlayerSessions',
    '/#X-Amz-Target=GameLift.DescribePlayerSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribePlayerSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribePlayerSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribePlayerSessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribePlayerSessions'].post(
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

export function getPostXAmzTargetGameLiftDescribeRuntimeConfigurationKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeRuntimeConfiguration',
    '/#X-Amz-Target=GameLift.DescribeRuntimeConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeRuntimeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeRuntimeConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeRuntimeConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeRuntimeConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeScalingPoliciesKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeScalingPolicies',
    '/#X-Amz-Target=GameLift.DescribeScalingPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeScalingPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeScalingPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeScalingPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeScalingPolicies'].post(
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

export function getPostXAmzTargetGameLiftDescribeScriptKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeScript',
    '/#X-Amz-Target=GameLift.DescribeScript',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeScriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.DescribeScript']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.DescribeScript'].post(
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

export function getPostXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations',
    '/#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeVpcPeeringAuthorizations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftDescribeVpcPeeringConnectionsKey() {
  return [
    '#X-Amz-Target=GameLift.DescribeVpcPeeringConnections',
    '/#X-Amz-Target=GameLift.DescribeVpcPeeringConnections',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftDescribeVpcPeeringConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftDescribeVpcPeeringConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.DescribeVpcPeeringConnections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.DescribeVpcPeeringConnections'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftGetComputeAccessKey() {
  return [
    '#X-Amz-Target=GameLift.GetComputeAccess',
    '/#X-Amz-Target=GameLift.GetComputeAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftGetComputeAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftGetComputeAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetComputeAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.GetComputeAccess'].post(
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

export function getPostXAmzTargetGameLiftGetComputeAuthTokenKey() {
  return [
    '#X-Amz-Target=GameLift.GetComputeAuthToken',
    '/#X-Amz-Target=GameLift.GetComputeAuthToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftGetComputeAuthToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftGetComputeAuthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetComputeAuthToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.GetComputeAuthToken'].post(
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

export function getPostXAmzTargetGameLiftGetGameSessionLogUrlKey() {
  return [
    '#X-Amz-Target=GameLift.GetGameSessionLogUrl',
    '/#X-Amz-Target=GameLift.GetGameSessionLogUrl',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftGetGameSessionLogUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftGetGameSessionLogUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetGameSessionLogUrl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.GetGameSessionLogUrl'].post(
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

export function getPostXAmzTargetGameLiftGetInstanceAccessKey() {
  return [
    '#X-Amz-Target=GameLift.GetInstanceAccess',
    '/#X-Amz-Target=GameLift.GetInstanceAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftGetInstanceAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftGetInstanceAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.GetInstanceAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.GetInstanceAccess'].post(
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

export function getPostXAmzTargetGameLiftListAliasesKey() {
  return [
    '#X-Amz-Target=GameLift.ListAliases',
    '/#X-Amz-Target=GameLift.ListAliases',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListAliases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListAliases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListAliases'].post(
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

export function getPostXAmzTargetGameLiftListBuildsKey() {
  return [
    '#X-Amz-Target=GameLift.ListBuilds',
    '/#X-Amz-Target=GameLift.ListBuilds',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListBuilds<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListBuildsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListBuilds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListBuilds'].post(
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

export function getPostXAmzTargetGameLiftListComputeKey() {
  return [
    '#X-Amz-Target=GameLift.ListCompute',
    '/#X-Amz-Target=GameLift.ListCompute',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListCompute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListComputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListCompute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListCompute'].post(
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

export function getPostXAmzTargetGameLiftListFleetsKey() {
  return [
    '#X-Amz-Target=GameLift.ListFleets',
    '/#X-Amz-Target=GameLift.ListFleets',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListFleets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListFleetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListFleets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListFleets'].post(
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

export function getPostXAmzTargetGameLiftListGameServerGroupsKey() {
  return [
    '#X-Amz-Target=GameLift.ListGameServerGroups',
    '/#X-Amz-Target=GameLift.ListGameServerGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListGameServerGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListGameServerGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ListGameServerGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListGameServerGroups'].post(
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

export function getPostXAmzTargetGameLiftListGameServersKey() {
  return [
    '#X-Amz-Target=GameLift.ListGameServers',
    '/#X-Amz-Target=GameLift.ListGameServers',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListGameServers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListGameServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ListGameServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListGameServers'].post(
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

export function getPostXAmzTargetGameLiftListLocationsKey() {
  return [
    '#X-Amz-Target=GameLift.ListLocations',
    '/#X-Amz-Target=GameLift.ListLocations',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListLocations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListLocations'].post(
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

export function getPostXAmzTargetGameLiftListScriptsKey() {
  return [
    '#X-Amz-Target=GameLift.ListScripts',
    '/#X-Amz-Target=GameLift.ListScripts',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListScripts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListScriptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListScripts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListScripts'].post(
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

export function getPostXAmzTargetGameLiftListTagsForResourceKey() {
  return [
    '#X-Amz-Target=GameLift.ListTagsForResource',
    '/#X-Amz-Target=GameLift.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ListTagsForResource'].post(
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

export function getPostXAmzTargetGameLiftPutScalingPolicyKey() {
  return [
    '#X-Amz-Target=GameLift.PutScalingPolicy',
    '/#X-Amz-Target=GameLift.PutScalingPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftPutScalingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftPutScalingPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.PutScalingPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.PutScalingPolicy'].post(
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

export function getPostXAmzTargetGameLiftRegisterComputeKey() {
  return [
    '#X-Amz-Target=GameLift.RegisterCompute',
    '/#X-Amz-Target=GameLift.RegisterCompute',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftRegisterCompute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftRegisterComputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.RegisterCompute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.RegisterCompute'].post(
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

export function getPostXAmzTargetGameLiftRegisterGameServerKey() {
  return [
    '#X-Amz-Target=GameLift.RegisterGameServer',
    '/#X-Amz-Target=GameLift.RegisterGameServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftRegisterGameServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftRegisterGameServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']>[1]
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
              (typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.RegisterGameServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.RegisterGameServer'].post(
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

export function getPostXAmzTargetGameLiftRequestUploadCredentialsKey() {
  return [
    '#X-Amz-Target=GameLift.RequestUploadCredentials',
    '/#X-Amz-Target=GameLift.RequestUploadCredentials',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftRequestUploadCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftRequestUploadCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.RequestUploadCredentials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.RequestUploadCredentials'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftResolveAliasKey() {
  return [
    '#X-Amz-Target=GameLift.ResolveAlias',
    '/#X-Amz-Target=GameLift.ResolveAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftResolveAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftResolveAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResolveAlias']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ResolveAlias'].post(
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

export function getPostXAmzTargetGameLiftResumeGameServerGroupKey() {
  return [
    '#X-Amz-Target=GameLift.ResumeGameServerGroup',
    '/#X-Amz-Target=GameLift.ResumeGameServerGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftResumeGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftResumeGameServerGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ResumeGameServerGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.ResumeGameServerGroup'].post(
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

export function getPostXAmzTargetGameLiftSearchGameSessionsKey() {
  return [
    '#X-Amz-Target=GameLift.SearchGameSessions',
    '/#X-Amz-Target=GameLift.SearchGameSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftSearchGameSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftSearchGameSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']>[1]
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
              (typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.SearchGameSessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.SearchGameSessions'].post(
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

export function getPostXAmzTargetGameLiftStartFleetActionsKey() {
  return [
    '#X-Amz-Target=GameLift.StartFleetActions',
    '/#X-Amz-Target=GameLift.StartFleetActions',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftStartFleetActions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftStartFleetActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartFleetActions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.StartFleetActions'].post(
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

export function getPostXAmzTargetGameLiftStartGameSessionPlacementKey() {
  return [
    '#X-Amz-Target=GameLift.StartGameSessionPlacement',
    '/#X-Amz-Target=GameLift.StartGameSessionPlacement',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftStartGameSessionPlacement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftStartGameSessionPlacementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartGameSessionPlacement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.StartGameSessionPlacement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftStartMatchBackfillKey() {
  return [
    '#X-Amz-Target=GameLift.StartMatchBackfill',
    '/#X-Amz-Target=GameLift.StartMatchBackfill',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftStartMatchBackfill<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftStartMatchBackfillKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']>[1]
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
              (typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartMatchBackfill']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.StartMatchBackfill'].post(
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

export function getPostXAmzTargetGameLiftStartMatchmakingKey() {
  return [
    '#X-Amz-Target=GameLift.StartMatchmaking',
    '/#X-Amz-Target=GameLift.StartMatchmaking',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftStartMatchmaking<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftStartMatchmakingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StartMatchmaking']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.StartMatchmaking'].post(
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

export function getPostXAmzTargetGameLiftStopFleetActionsKey() {
  return [
    '#X-Amz-Target=GameLift.StopFleetActions',
    '/#X-Amz-Target=GameLift.StopFleetActions',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftStopFleetActions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftStopFleetActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StopFleetActions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.StopFleetActions'].post(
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

export function getPostXAmzTargetGameLiftStopGameSessionPlacementKey() {
  return [
    '#X-Amz-Target=GameLift.StopGameSessionPlacement',
    '/#X-Amz-Target=GameLift.StopGameSessionPlacement',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftStopGameSessionPlacement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftStopGameSessionPlacementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StopGameSessionPlacement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.StopGameSessionPlacement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftStopMatchmakingKey() {
  return [
    '#X-Amz-Target=GameLift.StopMatchmaking',
    '/#X-Amz-Target=GameLift.StopMatchmaking',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftStopMatchmaking<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftStopMatchmakingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.StopMatchmaking']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.StopMatchmaking'].post(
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

export function getPostXAmzTargetGameLiftSuspendGameServerGroupKey() {
  return [
    '#X-Amz-Target=GameLift.SuspendGameServerGroup',
    '/#X-Amz-Target=GameLift.SuspendGameServerGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftSuspendGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftSuspendGameServerGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.SuspendGameServerGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.SuspendGameServerGroup'].post(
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

export function getPostXAmzTargetGameLiftTagResourceKey() {
  return [
    '#X-Amz-Target=GameLift.TagResource',
    '/#X-Amz-Target=GameLift.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.TagResource'].post(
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

export function getPostXAmzTargetGameLiftUntagResourceKey() {
  return [
    '#X-Amz-Target=GameLift.UntagResource',
    '/#X-Amz-Target=GameLift.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UntagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UntagResource'].post(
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

export function getPostXAmzTargetGameLiftUpdateAliasKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateAlias',
    '/#X-Amz-Target=GameLift.UpdateAlias',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateAlias']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateAlias'].post(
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

export function getPostXAmzTargetGameLiftUpdateBuildKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateBuild',
    '/#X-Amz-Target=GameLift.UpdateBuild',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateBuild<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateBuildKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateBuild']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateBuild'].post(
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

export function getPostXAmzTargetGameLiftUpdateFleetAttributesKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateFleetAttributes',
    '/#X-Amz-Target=GameLift.UpdateFleetAttributes',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateFleetAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateFleetAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetAttributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateFleetAttributes'].post(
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

export function getPostXAmzTargetGameLiftUpdateFleetCapacityKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateFleetCapacity',
    '/#X-Amz-Target=GameLift.UpdateFleetCapacity',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateFleetCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateFleetCapacityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetCapacity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateFleetCapacity'].post(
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

export function getPostXAmzTargetGameLiftUpdateFleetPortSettingsKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateFleetPortSettings',
    '/#X-Amz-Target=GameLift.UpdateFleetPortSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateFleetPortSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateFleetPortSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateFleetPortSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateFleetPortSettings'].post(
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

export function getPostXAmzTargetGameLiftUpdateGameServerKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateGameServer',
    '/#X-Amz-Target=GameLift.UpdateGameServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateGameServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateGameServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateGameServer'].post(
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

export function getPostXAmzTargetGameLiftUpdateGameServerGroupKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateGameServerGroup',
    '/#X-Amz-Target=GameLift.UpdateGameServerGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateGameServerGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateGameServerGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameServerGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateGameServerGroup'].post(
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

export function getPostXAmzTargetGameLiftUpdateGameSessionKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateGameSession',
    '/#X-Amz-Target=GameLift.UpdateGameSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateGameSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateGameSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameSession']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateGameSession'].post(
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

export function getPostXAmzTargetGameLiftUpdateGameSessionQueueKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateGameSessionQueue',
    '/#X-Amz-Target=GameLift.UpdateGameSessionQueue',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateGameSessionQueue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateGameSessionQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateGameSessionQueue']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateGameSessionQueue'].post(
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

export function getPostXAmzTargetGameLiftUpdateMatchmakingConfigurationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration',
    '/#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateMatchmakingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateMatchmakingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.UpdateMatchmakingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftUpdateRuntimeConfigurationKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateRuntimeConfiguration',
    '/#X-Amz-Target=GameLift.UpdateRuntimeConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateRuntimeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateRuntimeConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.UpdateRuntimeConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.UpdateRuntimeConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetGameLiftUpdateScriptKey() {
  return [
    '#X-Amz-Target=GameLift.UpdateScript',
    '/#X-Amz-Target=GameLift.UpdateScript',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftUpdateScript<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftUpdateScriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=GameLift.UpdateScript']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=GameLift.UpdateScript'].post(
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

export function getPostXAmzTargetGameLiftValidateMatchmakingRuleSetKey() {
  return [
    '#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet',
    '/#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetGameLiftValidateMatchmakingRuleSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetGameLiftValidateMatchmakingRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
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
              (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
