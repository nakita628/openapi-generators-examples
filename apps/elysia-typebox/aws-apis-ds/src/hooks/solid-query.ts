import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetDirectoryService20150416AcceptSharedDirectoryKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory'] as const
}

export function getXAmzTargetDirectoryService20150416AddIpRoutesKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes'] as const
}

export function getXAmzTargetDirectoryService20150416AddRegionKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.AddRegion'] as const
}

export function getXAmzTargetDirectoryService20150416AddTagsToResourceKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource'] as const
}

export function getXAmzTargetDirectoryService20150416CancelSchemaExtensionKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension'] as const
}

export function getXAmzTargetDirectoryService20150416ConnectDirectoryKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory'] as const
}

export function getXAmzTargetDirectoryService20150416CreateAliasKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CreateAlias'] as const
}

export function getXAmzTargetDirectoryService20150416CreateComputerKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CreateComputer'] as const
}

export function getXAmzTargetDirectoryService20150416CreateConditionalForwarderKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder'] as const
}

export function getXAmzTargetDirectoryService20150416CreateDirectoryKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CreateDirectory'] as const
}

export function getXAmzTargetDirectoryService20150416CreateLogSubscriptionKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription'] as const
}

export function getXAmzTargetDirectoryService20150416CreateMicrosoftADKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD'] as const
}

export function getXAmzTargetDirectoryService20150416CreateSnapshotKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot'] as const
}

export function getXAmzTargetDirectoryService20150416CreateTrustKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.CreateTrust'] as const
}

export function getXAmzTargetDirectoryService20150416DeleteConditionalForwarderKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder'] as const
}

export function getXAmzTargetDirectoryService20150416DeleteDirectoryKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory'] as const
}

export function getXAmzTargetDirectoryService20150416DeleteLogSubscriptionKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription'] as const
}

export function getXAmzTargetDirectoryService20150416DeleteSnapshotKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot'] as const
}

export function getXAmzTargetDirectoryService20150416DeleteTrustKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DeleteTrust'] as const
}

export function getXAmzTargetDirectoryService20150416DeregisterCertificateKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate'] as const
}

export function getXAmzTargetDirectoryService20150416DeregisterEventTopicKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeCertificateKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeConditionalForwardersKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeDirectoriesKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeDomainControllersKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeEventTopicsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeLDAPSSettingsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeRegionsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeRegions'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeSettingsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeSettings'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeSharedDirectoriesKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeSnapshotsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeTrustsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts'] as const
}

export function getXAmzTargetDirectoryService20150416DescribeUpdateDirectoryKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory'] as const
}

export function getXAmzTargetDirectoryService20150416DisableClientAuthenticationKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication'] as const
}

export function getXAmzTargetDirectoryService20150416DisableLDAPSKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS'] as const
}

export function getXAmzTargetDirectoryService20150416DisableRadiusKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DisableRadius'] as const
}

export function getXAmzTargetDirectoryService20150416DisableSsoKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.DisableSso'] as const
}

export function getXAmzTargetDirectoryService20150416EnableClientAuthenticationKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication'] as const
}

export function getXAmzTargetDirectoryService20150416EnableLDAPSKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS'] as const
}

export function getXAmzTargetDirectoryService20150416EnableRadiusKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.EnableRadius'] as const
}

export function getXAmzTargetDirectoryService20150416EnableSsoKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.EnableSso'] as const
}

export function getXAmzTargetDirectoryService20150416GetDirectoryLimitsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits'] as const
}

export function getXAmzTargetDirectoryService20150416GetSnapshotLimitsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits'] as const
}

export function getXAmzTargetDirectoryService20150416ListCertificatesKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.ListCertificates'] as const
}

export function getXAmzTargetDirectoryService20150416ListIpRoutesKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes'] as const
}

export function getXAmzTargetDirectoryService20150416ListLogSubscriptionsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions'] as const
}

export function getXAmzTargetDirectoryService20150416ListSchemaExtensionsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions'] as const
}

export function getXAmzTargetDirectoryService20150416ListTagsForResourceKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource'] as const
}

export function getXAmzTargetDirectoryService20150416RegisterCertificateKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate'] as const
}

export function getXAmzTargetDirectoryService20150416RegisterEventTopicKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic'] as const
}

export function getXAmzTargetDirectoryService20150416RejectSharedDirectoryKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory'] as const
}

export function getXAmzTargetDirectoryService20150416RemoveIpRoutesKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes'] as const
}

export function getXAmzTargetDirectoryService20150416RemoveRegionKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.RemoveRegion'] as const
}

export function getXAmzTargetDirectoryService20150416RemoveTagsFromResourceKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource'] as const
}

export function getXAmzTargetDirectoryService20150416ResetUserPasswordKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword'] as const
}

export function getXAmzTargetDirectoryService20150416RestoreFromSnapshotKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot'] as const
}

export function getXAmzTargetDirectoryService20150416ShareDirectoryKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.ShareDirectory'] as const
}

export function getXAmzTargetDirectoryService20150416StartSchemaExtensionKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension'] as const
}

export function getXAmzTargetDirectoryService20150416UnshareDirectoryKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory'] as const
}

export function getXAmzTargetDirectoryService20150416UpdateConditionalForwarderKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder'] as const
}

export function getXAmzTargetDirectoryService20150416UpdateDirectorySetupKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup'] as const
}

export function getXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers'] as const
}

export function getXAmzTargetDirectoryService20150416UpdateRadiusKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.UpdateRadius'] as const
}

export function getXAmzTargetDirectoryService20150416UpdateSettingsKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.UpdateSettings'] as const
}

export function getXAmzTargetDirectoryService20150416UpdateTrustKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.UpdateTrust'] as const
}

export function getXAmzTargetDirectoryService20150416VerifyTrustKey() {
  return ['#X-Amz-Target=DirectoryService_20150416.VerifyTrust'] as const
}

export function getPostXAmzTargetDirectoryService20150416AcceptSharedDirectoryMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory',
    '/#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416AcceptSharedDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416AcceptSharedDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416AcceptSharedDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.AcceptSharedDirectory']['post']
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
      getPostXAmzTargetDirectoryService20150416AcceptSharedDirectoryMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416AddIpRoutesMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.AddIpRoutes',
    '/#X-Amz-Target=DirectoryService_20150416.AddIpRoutes',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416AddIpRoutesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416AddIpRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.AddIpRoutes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416AddIpRoutes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddIpRoutes']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416AddIpRoutesMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416AddRegionMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.AddRegion',
    '/#X-Amz-Target=DirectoryService_20150416.AddRegion',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416AddRegionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.AddRegion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.AddRegion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddRegion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddRegion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416AddRegionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.AddRegion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416AddRegion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.AddRegion']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddRegion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddRegion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddRegion']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416AddRegionMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416AddTagsToResourceMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.AddTagsToResource',
    '/#X-Amz-Target=DirectoryService_20150416.AddTagsToResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416AddTagsToResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416AddTagsToResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.AddTagsToResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416AddTagsToResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.AddTagsToResource']['post']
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
      getPostXAmzTargetDirectoryService20150416AddTagsToResourceMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CancelSchemaExtensionMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension',
    '/#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CancelSchemaExtensionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CancelSchemaExtensionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CancelSchemaExtension<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CancelSchemaExtension']['post']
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
      getPostXAmzTargetDirectoryService20150416CancelSchemaExtensionMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416ConnectDirectoryMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.ConnectDirectory',
    '/#X-Amz-Target=DirectoryService_20150416.ConnectDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416ConnectDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416ConnectDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.ConnectDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416ConnectDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ConnectDirectory']['post']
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
      getPostXAmzTargetDirectoryService20150416ConnectDirectoryMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CreateAliasMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CreateAlias',
    '/#X-Amz-Target=DirectoryService_20150416.CreateAlias',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CreateAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateAlias']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateAlias']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateAlias']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateAlias']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CreateAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CreateAlias'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CreateAlias<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateAlias']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateAlias']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateAlias']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateAlias']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416CreateAliasMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CreateComputerMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CreateComputer',
    '/#X-Amz-Target=DirectoryService_20150416.CreateComputer',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CreateComputerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateComputer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateComputer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateComputer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateComputer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CreateComputerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CreateComputer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CreateComputer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateComputer']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateComputer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateComputer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateComputer']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416CreateComputerMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CreateConditionalForwarderMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder',
    '/#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CreateConditionalForwarderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CreateConditionalForwarderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CreateConditionalForwarder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateConditionalForwarder']['post']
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
      getPostXAmzTargetDirectoryService20150416CreateConditionalForwarderMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CreateDirectoryMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CreateDirectory',
    '/#X-Amz-Target=DirectoryService_20150416.CreateDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CreateDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateDirectory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CreateDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CreateDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CreateDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateDirectory']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateDirectory']['post']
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
      getPostXAmzTargetDirectoryService20150416CreateDirectoryMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CreateLogSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription',
    '/#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CreateLogSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CreateLogSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CreateLogSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateLogSubscription']['post']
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
      getPostXAmzTargetDirectoryService20150416CreateLogSubscriptionMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CreateMicrosoftADMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD',
    '/#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CreateMicrosoftADMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CreateMicrosoftADMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CreateMicrosoftAD<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateMicrosoftAD']['post']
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
      getPostXAmzTargetDirectoryService20150416CreateMicrosoftADMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CreateSnapshotMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CreateSnapshot',
    '/#X-Amz-Target=DirectoryService_20150416.CreateSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CreateSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CreateSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CreateSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CreateSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateSnapshot']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416CreateSnapshotMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416CreateTrustMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.CreateTrust',
    '/#X-Amz-Target=DirectoryService_20150416.CreateTrust',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416CreateTrustMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateTrust']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateTrust']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateTrust']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateTrust']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416CreateTrustMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.CreateTrust'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416CreateTrust<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateTrust']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateTrust']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateTrust']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.CreateTrust']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416CreateTrustMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DeleteConditionalForwarderMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder',
    '/#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DeleteConditionalForwarderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DeleteConditionalForwarderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DeleteConditionalForwarder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteConditionalForwarder']['post']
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
      getPostXAmzTargetDirectoryService20150416DeleteConditionalForwarderMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DeleteDirectoryMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DeleteDirectory',
    '/#X-Amz-Target=DirectoryService_20150416.DeleteDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DeleteDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DeleteDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DeleteDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DeleteDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteDirectory']['post']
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
      getPostXAmzTargetDirectoryService20150416DeleteDirectoryMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DeleteLogSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription',
    '/#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DeleteLogSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DeleteLogSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DeleteLogSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteLogSubscription']['post']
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
      getPostXAmzTargetDirectoryService20150416DeleteLogSubscriptionMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DeleteSnapshotMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot',
    '/#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DeleteSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DeleteSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DeleteSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416DeleteSnapshotMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DeleteTrustMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DeleteTrust',
    '/#X-Amz-Target=DirectoryService_20150416.DeleteTrust',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DeleteTrustMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteTrust']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteTrust']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteTrust']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteTrust']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DeleteTrustMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DeleteTrust'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DeleteTrust<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteTrust']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteTrust']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteTrust']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeleteTrust']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416DeleteTrustMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DeregisterCertificateMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate',
    '/#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DeregisterCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DeregisterCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DeregisterCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate']['post']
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
      getPostXAmzTargetDirectoryService20150416DeregisterCertificateMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DeregisterEventTopicMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic',
    '/#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DeregisterEventTopicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DeregisterEventTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DeregisterEventTopic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DeregisterEventTopic']['post']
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
      getPostXAmzTargetDirectoryService20150416DeregisterEventTopicMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeCertificateMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeCertificate',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeCertificate']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeCertificateMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeClientAuthenticationSettings']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeConditionalForwardersMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeConditionalForwardersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetDirectoryService20150416DescribeConditionalForwardersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeConditionalForwarders<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeConditionalForwarders']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeConditionalForwardersMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeDirectoriesMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeDirectories',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeDirectories',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeDirectoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeDirectoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeDirectories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeDirectories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDirectories']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeDirectoriesMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeDomainControllersMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeDomainControllersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeDomainControllersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeDomainControllers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeDomainControllersMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeEventTopicsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeEventTopicsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeEventTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeEventTopics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeEventTopics']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeEventTopicsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeLDAPSSettingsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeLDAPSSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeLDAPSSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeLDAPSSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeLDAPSSettingsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeRegionsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeRegions',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeRegions',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeRegionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeRegions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeRegions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeRegions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeRegions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeRegions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeRegions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeRegions']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeRegions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeRegions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeRegions']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeRegionsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeSettingsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeSettings',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSettings']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSettings']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSettings']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeSettingsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeSharedDirectoriesMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeSharedDirectoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeSharedDirectoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeSharedDirectories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSharedDirectories']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeSharedDirectoriesMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeSnapshotsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeSnapshotsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeTrustsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeTrusts',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeTrusts',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeTrustsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeTrustsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeTrusts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeTrusts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeTrusts']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416DescribeTrustsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DescribeUpdateDirectoryMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory',
    '/#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DescribeUpdateDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DescribeUpdateDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DescribeUpdateDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DescribeUpdateDirectory']['post']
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
      getPostXAmzTargetDirectoryService20150416DescribeUpdateDirectoryMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DisableClientAuthenticationMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication',
    '/#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DisableClientAuthenticationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DisableClientAuthenticationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DisableClientAuthentication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableClientAuthentication']['post']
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
      getPostXAmzTargetDirectoryService20150416DisableClientAuthenticationMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DisableLDAPSMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DisableLDAPS',
    '/#X-Amz-Target=DirectoryService_20150416.DisableLDAPS',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DisableLDAPSMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DisableLDAPSMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DisableLDAPS'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DisableLDAPS<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableLDAPS']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416DisableLDAPSMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DisableRadiusMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DisableRadius',
    '/#X-Amz-Target=DirectoryService_20150416.DisableRadius',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DisableRadiusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableRadius']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableRadius']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableRadius']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableRadius']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DisableRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DisableRadius'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DisableRadius<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableRadius']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableRadius']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableRadius']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableRadius']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416DisableRadiusMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416DisableSsoMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.DisableSso',
    '/#X-Amz-Target=DirectoryService_20150416.DisableSso',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416DisableSsoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableSso']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableSso']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableSso']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableSso']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416DisableSsoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.DisableSso'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416DisableSso<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableSso']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableSso']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableSso']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.DisableSso']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416DisableSsoMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416EnableClientAuthenticationMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication',
    '/#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416EnableClientAuthenticationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416EnableClientAuthenticationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416EnableClientAuthentication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableClientAuthentication']['post']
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
      getPostXAmzTargetDirectoryService20150416EnableClientAuthenticationMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416EnableLDAPSMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.EnableLDAPS',
    '/#X-Amz-Target=DirectoryService_20150416.EnableLDAPS',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416EnableLDAPSMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416EnableLDAPSMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.EnableLDAPS'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416EnableLDAPS<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableLDAPS']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416EnableLDAPSMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416EnableRadiusMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.EnableRadius',
    '/#X-Amz-Target=DirectoryService_20150416.EnableRadius',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416EnableRadiusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableRadius']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableRadius']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableRadius']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableRadius']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416EnableRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.EnableRadius'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416EnableRadius<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableRadius']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableRadius']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableRadius']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableRadius']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416EnableRadiusMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416EnableSsoMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.EnableSso',
    '/#X-Amz-Target=DirectoryService_20150416.EnableSso',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416EnableSsoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableSso']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableSso']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableSso']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableSso']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416EnableSsoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.EnableSso'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416EnableSso<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableSso']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableSso']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableSso']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.EnableSso']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416EnableSsoMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416GetDirectoryLimitsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits',
    '/#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416GetDirectoryLimitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416GetDirectoryLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416GetDirectoryLimits<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits']['post']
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
      getPostXAmzTargetDirectoryService20150416GetDirectoryLimitsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416GetSnapshotLimitsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits',
    '/#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416GetSnapshotLimitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416GetSnapshotLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416GetSnapshotLimits<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits']['post']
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
      getPostXAmzTargetDirectoryService20150416GetSnapshotLimitsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416ListCertificatesMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.ListCertificates',
    '/#X-Amz-Target=DirectoryService_20150416.ListCertificates',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416ListCertificatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListCertificates']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListCertificates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListCertificates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListCertificates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416ListCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.ListCertificates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416ListCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListCertificates']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListCertificates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListCertificates']['post']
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
      getPostXAmzTargetDirectoryService20150416ListCertificatesMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416ListIpRoutesMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.ListIpRoutes',
    '/#X-Amz-Target=DirectoryService_20150416.ListIpRoutes',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416ListIpRoutesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416ListIpRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.ListIpRoutes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416ListIpRoutes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListIpRoutes']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416ListIpRoutesMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416ListLogSubscriptionsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions',
    '/#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416ListLogSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416ListLogSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416ListLogSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions']['post']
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
      getPostXAmzTargetDirectoryService20150416ListLogSubscriptionsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416ListSchemaExtensionsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions',
    '/#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416ListSchemaExtensionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416ListSchemaExtensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416ListSchemaExtensions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions']['post']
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
      getPostXAmzTargetDirectoryService20150416ListSchemaExtensionsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.ListTagsForResource',
    '/#X-Amz-Target=DirectoryService_20150416.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ListTagsForResource']['post']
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
      getPostXAmzTargetDirectoryService20150416ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416RegisterCertificateMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.RegisterCertificate',
    '/#X-Amz-Target=DirectoryService_20150416.RegisterCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416RegisterCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416RegisterCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.RegisterCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416RegisterCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterCertificate']['post']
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
      getPostXAmzTargetDirectoryService20150416RegisterCertificateMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416RegisterEventTopicMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic',
    '/#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416RegisterEventTopicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416RegisterEventTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416RegisterEventTopic<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RegisterEventTopic']['post']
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
      getPostXAmzTargetDirectoryService20150416RegisterEventTopicMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416RejectSharedDirectoryMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory',
    '/#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416RejectSharedDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416RejectSharedDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416RejectSharedDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RejectSharedDirectory']['post']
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
      getPostXAmzTargetDirectoryService20150416RejectSharedDirectoryMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416RemoveIpRoutesMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes',
    '/#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416RemoveIpRoutesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416RemoveIpRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416RemoveIpRoutes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveIpRoutes']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416RemoveIpRoutesMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416RemoveRegionMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.RemoveRegion',
    '/#X-Amz-Target=DirectoryService_20150416.RemoveRegion',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416RemoveRegionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveRegion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveRegion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveRegion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveRegion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416RemoveRegionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.RemoveRegion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416RemoveRegion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveRegion']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveRegion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveRegion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveRegion']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416RemoveRegionMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416RemoveTagsFromResourceMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource',
    '/#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416RemoveTagsFromResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416RemoveTagsFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416RemoveTagsFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource']['post']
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
      getPostXAmzTargetDirectoryService20150416RemoveTagsFromResourceMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416ResetUserPasswordMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.ResetUserPassword',
    '/#X-Amz-Target=DirectoryService_20150416.ResetUserPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416ResetUserPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416ResetUserPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.ResetUserPassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416ResetUserPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ResetUserPassword']['post']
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
      getPostXAmzTargetDirectoryService20150416ResetUserPasswordMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416RestoreFromSnapshotMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot',
    '/#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416RestoreFromSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416RestoreFromSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416RestoreFromSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot']['post']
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
      getPostXAmzTargetDirectoryService20150416RestoreFromSnapshotMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416ShareDirectoryMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.ShareDirectory',
    '/#X-Amz-Target=DirectoryService_20150416.ShareDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416ShareDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.ShareDirectory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.ShareDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ShareDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.ShareDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416ShareDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.ShareDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416ShareDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.ShareDirectory']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.ShareDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ShareDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.ShareDirectory']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416ShareDirectoryMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416StartSchemaExtensionMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension',
    '/#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416StartSchemaExtensionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416StartSchemaExtensionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416StartSchemaExtension<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.StartSchemaExtension']['post']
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
      getPostXAmzTargetDirectoryService20150416StartSchemaExtensionMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416UnshareDirectoryMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.UnshareDirectory',
    '/#X-Amz-Target=DirectoryService_20150416.UnshareDirectory',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416UnshareDirectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416UnshareDirectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.UnshareDirectory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416UnshareDirectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UnshareDirectory']['post']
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
      getPostXAmzTargetDirectoryService20150416UnshareDirectoryMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416UpdateConditionalForwarderMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder',
    '/#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416UpdateConditionalForwarderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416UpdateConditionalForwarderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416UpdateConditionalForwarder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateConditionalForwarder']['post']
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
      getPostXAmzTargetDirectoryService20150416UpdateConditionalForwarderMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416UpdateDirectorySetupMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup',
    '/#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416UpdateDirectorySetupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416UpdateDirectorySetupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416UpdateDirectorySetup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateDirectorySetup']['post']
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
      getPostXAmzTargetDirectoryService20150416UpdateDirectorySetupMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers',
    '/#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers']['post']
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
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers']['post']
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers']['post']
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
      getPostXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416UpdateRadiusMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.UpdateRadius',
    '/#X-Amz-Target=DirectoryService_20150416.UpdateRadius',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416UpdateRadiusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateRadius']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateRadius']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateRadius']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateRadius']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416UpdateRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.UpdateRadius'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416UpdateRadius<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateRadius']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateRadius']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateRadius']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateRadius']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416UpdateRadiusMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416UpdateSettingsMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.UpdateSettings',
    '/#X-Amz-Target=DirectoryService_20150416.UpdateSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416UpdateSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416UpdateSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.UpdateSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416UpdateSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateSettings']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateSettings']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416UpdateSettingsMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416UpdateTrustMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.UpdateTrust',
    '/#X-Amz-Target=DirectoryService_20150416.UpdateTrust',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416UpdateTrustMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateTrust']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateTrust']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateTrust']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateTrust']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416UpdateTrustMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.UpdateTrust'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416UpdateTrust<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateTrust']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateTrust']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateTrust']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.UpdateTrust']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416UpdateTrustMutationOptions<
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

export function getPostXAmzTargetDirectoryService20150416VerifyTrustMutationKey() {
  return [
    '#X-Amz-Target=DirectoryService_20150416.VerifyTrust',
    '/#X-Amz-Target=DirectoryService_20150416.VerifyTrust',
    'POST',
  ] as const
}

export function getPostXAmzTargetDirectoryService20150416VerifyTrustMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.VerifyTrust']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.VerifyTrust']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.VerifyTrust']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DirectoryService_20150416.VerifyTrust']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDirectoryService20150416VerifyTrustMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DirectoryService_20150416.VerifyTrust'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDirectoryService20150416VerifyTrust<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DirectoryService_20150416.VerifyTrust']['post']>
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
                (typeof client)['#X-Amz-Target=DirectoryService_20150416.VerifyTrust']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.VerifyTrust']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DirectoryService_20150416.VerifyTrust']['post']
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
    const mutationDefaults = getPostXAmzTargetDirectoryService20150416VerifyTrustMutationOptions<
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
