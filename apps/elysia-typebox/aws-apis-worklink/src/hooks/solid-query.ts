import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getUpdateFleetMetadataKey() {
  return ['UpdateFleetMetadata'] as const
}

export function getAssociateDomainKey() {
  return ['associateDomain'] as const
}

export function getAssociateWebsiteAuthorizationProviderKey() {
  return ['associateWebsiteAuthorizationProvider'] as const
}

export function getAssociateWebsiteCertificateAuthorityKey() {
  return ['associateWebsiteCertificateAuthority'] as const
}

export function getCreateFleetKey() {
  return ['createFleet'] as const
}

export function getDeleteFleetKey() {
  return ['deleteFleet'] as const
}

export function getDescribeAuditStreamConfigurationKey() {
  return ['describeAuditStreamConfiguration'] as const
}

export function getDescribeCompanyNetworkConfigurationKey() {
  return ['describeCompanyNetworkConfiguration'] as const
}

export function getDescribeDeviceKey() {
  return ['describeDevice'] as const
}

export function getDescribeDevicePolicyConfigurationKey() {
  return ['describeDevicePolicyConfiguration'] as const
}

export function getDescribeDomainKey() {
  return ['describeDomain'] as const
}

export function getDescribeFleetMetadataKey() {
  return ['describeFleetMetadata'] as const
}

export function getDescribeIdentityProviderConfigurationKey() {
  return ['describeIdentityProviderConfiguration'] as const
}

export function getDescribeWebsiteCertificateAuthorityKey() {
  return ['describeWebsiteCertificateAuthority'] as const
}

export function getDisassociateDomainKey() {
  return ['disassociateDomain'] as const
}

export function getDisassociateWebsiteAuthorizationProviderKey() {
  return ['disassociateWebsiteAuthorizationProvider'] as const
}

export function getDisassociateWebsiteCertificateAuthorityKey() {
  return ['disassociateWebsiteCertificateAuthority'] as const
}

export function getListDevicesKey() {
  return ['listDevices'] as const
}

export function getListDomainsKey() {
  return ['listDomains'] as const
}

export function getListFleetsKey() {
  return ['listFleets'] as const
}

export function getListWebsiteAuthorizationProvidersKey() {
  return ['listWebsiteAuthorizationProviders'] as const
}

export function getListWebsiteCertificateAuthoritiesKey() {
  return ['listWebsiteCertificateAuthorities'] as const
}

export function getRestoreDomainAccessKey() {
  return ['restoreDomainAccess'] as const
}

export function getRevokeDomainAccessKey() {
  return ['revokeDomainAccess'] as const
}

export function getSignOutUserKey() {
  return ['signOutUser'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getUpdateAuditStreamConfigurationKey() {
  return ['updateAuditStreamConfiguration'] as const
}

export function getUpdateCompanyNetworkConfigurationKey() {
  return ['updateCompanyNetworkConfiguration'] as const
}

export function getUpdateDevicePolicyConfigurationKey() {
  return ['updateDevicePolicyConfiguration'] as const
}

export function getUpdateDomainMetadataKey() {
  return ['updateDomainMetadata'] as const
}

export function getUpdateIdentityProviderConfigurationKey() {
  return ['updateIdentityProviderConfiguration'] as const
}

export function getPostAssociateDomainMutationKey() {
  return ['associateDomain', '/associateDomain', 'POST'] as const
}

export function getPostAssociateDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.associateDomain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.associateDomain.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.associateDomain.post>[0]
      options?: Parameters<typeof client.associateDomain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associateDomain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssociateDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.associateDomain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.associateDomain.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.associateDomain.post>[0]
            options?: Parameters<typeof client.associateDomain.post>[1]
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
    const mutationDefaults = getPostAssociateDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAssociateWebsiteAuthorizationProviderMutationKey() {
  return [
    'associateWebsiteAuthorizationProvider',
    '/associateWebsiteAuthorizationProvider',
    'POST',
  ] as const
}

export function getPostAssociateWebsiteAuthorizationProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associateWebsiteAuthorizationProvider.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.associateWebsiteAuthorizationProvider.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.associateWebsiteAuthorizationProvider.post>[0]
      options?: Parameters<typeof client.associateWebsiteAuthorizationProvider.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociateWebsiteAuthorizationProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associateWebsiteAuthorizationProvider.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssociateWebsiteAuthorizationProvider<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associateWebsiteAuthorizationProvider.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.associateWebsiteAuthorizationProvider.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.associateWebsiteAuthorizationProvider.post>[0]
            options?: Parameters<typeof client.associateWebsiteAuthorizationProvider.post>[1]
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
    const mutationDefaults = getPostAssociateWebsiteAuthorizationProviderMutationOptions<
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

export function getPostAssociateWebsiteCertificateAuthorityMutationKey() {
  return [
    'associateWebsiteCertificateAuthority',
    '/associateWebsiteCertificateAuthority',
    'POST',
  ] as const
}

export function getPostAssociateWebsiteCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associateWebsiteCertificateAuthority.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.associateWebsiteCertificateAuthority.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.associateWebsiteCertificateAuthority.post>[0]
      options?: Parameters<typeof client.associateWebsiteCertificateAuthority.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociateWebsiteCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associateWebsiteCertificateAuthority.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssociateWebsiteCertificateAuthority<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associateWebsiteCertificateAuthority.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.associateWebsiteCertificateAuthority.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.associateWebsiteCertificateAuthority.post>[0]
            options?: Parameters<typeof client.associateWebsiteCertificateAuthority.post>[1]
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
    const mutationDefaults = getPostAssociateWebsiteCertificateAuthorityMutationOptions<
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

export function getPostCreateFleetMutationKey() {
  return ['createFleet', '/createFleet', 'POST'] as const
}

export function getPostCreateFleetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createFleet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createFleet.post>[0]
      options?: Parameters<typeof client.createFleet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createFleet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCreateFleet<
  TError = Exclude<Awaited<ReturnType<typeof client.createFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.createFleet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.createFleet.post>[0]
            options?: Parameters<typeof client.createFleet.post>[1]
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
    const mutationDefaults = getPostCreateFleetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteFleetMutationKey() {
  return ['deleteFleet', '/deleteFleet', 'POST'] as const
}

export function getPostDeleteFleetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteFleet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.deleteFleet.post>[0]
      options?: Parameters<typeof client.deleteFleet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteFleet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteFleet<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteFleet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteFleet.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.deleteFleet.post>[0]
            options?: Parameters<typeof client.deleteFleet.post>[1]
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
    const mutationDefaults = getPostDeleteFleetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeAuditStreamConfigurationMutationKey() {
  return ['describeAuditStreamConfiguration', '/describeAuditStreamConfiguration', 'POST'] as const
}

export function getPostDescribeAuditStreamConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeAuditStreamConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeAuditStreamConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeAuditStreamConfiguration.post>[0]
      options?: Parameters<typeof client.describeAuditStreamConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeAuditStreamConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeAuditStreamConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeAuditStreamConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeAuditStreamConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeAuditStreamConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeAuditStreamConfiguration.post>[0]
            options?: Parameters<typeof client.describeAuditStreamConfiguration.post>[1]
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
    const mutationDefaults = getPostDescribeAuditStreamConfigurationMutationOptions<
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

export function getPostDescribeCompanyNetworkConfigurationMutationKey() {
  return [
    'describeCompanyNetworkConfiguration',
    '/describeCompanyNetworkConfiguration',
    'POST',
  ] as const
}

export function getPostDescribeCompanyNetworkConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeCompanyNetworkConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeCompanyNetworkConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeCompanyNetworkConfiguration.post>[0]
      options?: Parameters<typeof client.describeCompanyNetworkConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeCompanyNetworkConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeCompanyNetworkConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeCompanyNetworkConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeCompanyNetworkConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeCompanyNetworkConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeCompanyNetworkConfiguration.post>[0]
            options?: Parameters<typeof client.describeCompanyNetworkConfiguration.post>[1]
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
    const mutationDefaults = getPostDescribeCompanyNetworkConfigurationMutationOptions<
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

export function getPostDescribeDeviceMutationKey() {
  return ['describeDevice', '/describeDevice', 'POST'] as const
}

export function getPostDescribeDeviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeDevice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeDevice.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeDevice.post>[0]
      options?: Parameters<typeof client.describeDevice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeDevice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.describeDevice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.describeDevice.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.describeDevice.post>[0]
            options?: Parameters<typeof client.describeDevice.post>[1]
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
    const mutationDefaults = getPostDescribeDeviceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeDevicePolicyConfigurationMutationKey() {
  return [
    'describeDevicePolicyConfiguration',
    '/describeDevicePolicyConfiguration',
    'POST',
  ] as const
}

export function getPostDescribeDevicePolicyConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeDevicePolicyConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeDevicePolicyConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeDevicePolicyConfiguration.post>[0]
      options?: Parameters<typeof client.describeDevicePolicyConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeDevicePolicyConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeDevicePolicyConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeDevicePolicyConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeDevicePolicyConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeDevicePolicyConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeDevicePolicyConfiguration.post>[0]
            options?: Parameters<typeof client.describeDevicePolicyConfiguration.post>[1]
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
    const mutationDefaults = getPostDescribeDevicePolicyConfigurationMutationOptions<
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

export function getPostDescribeDomainMutationKey() {
  return ['describeDomain', '/describeDomain', 'POST'] as const
}

export function getPostDescribeDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeDomain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeDomain.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeDomain.post>[0]
      options?: Parameters<typeof client.describeDomain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeDomain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.describeDomain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.describeDomain.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.describeDomain.post>[0]
            options?: Parameters<typeof client.describeDomain.post>[1]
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
    const mutationDefaults = getPostDescribeDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeFleetMetadataMutationKey() {
  return ['describeFleetMetadata', '/describeFleetMetadata', 'POST'] as const
}

export function getPostDescribeFleetMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describeFleetMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describeFleetMetadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describeFleetMetadata.post>[0]
      options?: Parameters<typeof client.describeFleetMetadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeFleetMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeFleetMetadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeFleetMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.describeFleetMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeFleetMetadata.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeFleetMetadata.post>[0]
            options?: Parameters<typeof client.describeFleetMetadata.post>[1]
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
    const mutationDefaults = getPostDescribeFleetMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDescribeIdentityProviderConfigurationMutationKey() {
  return [
    'describeIdentityProviderConfiguration',
    '/describeIdentityProviderConfiguration',
    'POST',
  ] as const
}

export function getPostDescribeIdentityProviderConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeIdentityProviderConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeIdentityProviderConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeIdentityProviderConfiguration.post>[0]
      options?: Parameters<typeof client.describeIdentityProviderConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeIdentityProviderConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeIdentityProviderConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeIdentityProviderConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeIdentityProviderConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeIdentityProviderConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeIdentityProviderConfiguration.post>[0]
            options?: Parameters<typeof client.describeIdentityProviderConfiguration.post>[1]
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
    const mutationDefaults = getPostDescribeIdentityProviderConfigurationMutationOptions<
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

export function getPostDescribeWebsiteCertificateAuthorityMutationKey() {
  return [
    'describeWebsiteCertificateAuthority',
    '/describeWebsiteCertificateAuthority',
    'POST',
  ] as const
}

export function getPostDescribeWebsiteCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeWebsiteCertificateAuthority.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.describeWebsiteCertificateAuthority.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.describeWebsiteCertificateAuthority.post>[0]
      options?: Parameters<typeof client.describeWebsiteCertificateAuthority.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeWebsiteCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describeWebsiteCertificateAuthority.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDescribeWebsiteCertificateAuthority<
  TError = Exclude<
    Awaited<ReturnType<typeof client.describeWebsiteCertificateAuthority.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.describeWebsiteCertificateAuthority.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.describeWebsiteCertificateAuthority.post>[0]
            options?: Parameters<typeof client.describeWebsiteCertificateAuthority.post>[1]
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
    const mutationDefaults = getPostDescribeWebsiteCertificateAuthorityMutationOptions<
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

export function getPostDisassociateDomainMutationKey() {
  return ['disassociateDomain', '/disassociateDomain', 'POST'] as const
}

export function getPostDisassociateDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.disassociateDomain.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.disassociateDomain.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.disassociateDomain.post>[0]
      options?: Parameters<typeof client.disassociateDomain.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisassociateDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disassociateDomain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDisassociateDomain<
  TError = Exclude<Awaited<ReturnType<typeof client.disassociateDomain.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.disassociateDomain.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.disassociateDomain.post>[0]
            options?: Parameters<typeof client.disassociateDomain.post>[1]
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
    const mutationDefaults = getPostDisassociateDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDisassociateWebsiteAuthorizationProviderMutationKey() {
  return [
    'disassociateWebsiteAuthorizationProvider',
    '/disassociateWebsiteAuthorizationProvider',
    'POST',
  ] as const
}

export function getPostDisassociateWebsiteAuthorizationProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateWebsiteAuthorizationProvider.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.disassociateWebsiteAuthorizationProvider.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.disassociateWebsiteAuthorizationProvider.post>[0]
      options?: Parameters<typeof client.disassociateWebsiteAuthorizationProvider.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisassociateWebsiteAuthorizationProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disassociateWebsiteAuthorizationProvider.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDisassociateWebsiteAuthorizationProvider<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateWebsiteAuthorizationProvider.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.disassociateWebsiteAuthorizationProvider.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.disassociateWebsiteAuthorizationProvider.post>[0]
            options?: Parameters<typeof client.disassociateWebsiteAuthorizationProvider.post>[1]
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
    const mutationDefaults = getPostDisassociateWebsiteAuthorizationProviderMutationOptions<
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

export function getPostDisassociateWebsiteCertificateAuthorityMutationKey() {
  return [
    'disassociateWebsiteCertificateAuthority',
    '/disassociateWebsiteCertificateAuthority',
    'POST',
  ] as const
}

export function getPostDisassociateWebsiteCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateWebsiteCertificateAuthority.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.disassociateWebsiteCertificateAuthority.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.disassociateWebsiteCertificateAuthority.post>[0]
      options?: Parameters<typeof client.disassociateWebsiteCertificateAuthority.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisassociateWebsiteCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disassociateWebsiteCertificateAuthority.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostDisassociateWebsiteCertificateAuthority<
  TError = Exclude<
    Awaited<ReturnType<typeof client.disassociateWebsiteCertificateAuthority.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.disassociateWebsiteCertificateAuthority.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.disassociateWebsiteCertificateAuthority.post>[0]
            options?: Parameters<typeof client.disassociateWebsiteCertificateAuthority.post>[1]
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
    const mutationDefaults = getPostDisassociateWebsiteCertificateAuthorityMutationOptions<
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

export function getPostListDevicesMutationKey() {
  return ['listDevices', '/listDevices', 'POST'] as const
}

export function getPostListDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listDevices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listDevices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listDevices.post>[0]
      options?: Parameters<typeof client.listDevices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listDevices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.listDevices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listDevices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listDevices.post>[0]
            options?: Parameters<typeof client.listDevices.post>[1]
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
    const mutationDefaults = getPostListDevicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListDomainsMutationKey() {
  return ['listDomains', '/listDomains', 'POST'] as const
}

export function getPostListDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listDomains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listDomains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listDomains.post>[0]
      options?: Parameters<typeof client.listDomains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listDomains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.listDomains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listDomains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listDomains.post>[0]
            options?: Parameters<typeof client.listDomains.post>[1]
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
    const mutationDefaults = getPostListDomainsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListFleetsMutationKey() {
  return ['listFleets', '/listFleets', 'POST'] as const
}

export function getPostListFleetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listFleets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listFleets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listFleets.post>[0]
      options?: Parameters<typeof client.listFleets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListFleetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listFleets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListFleets<
  TError = Exclude<Awaited<ReturnType<typeof client.listFleets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listFleets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listFleets.post>[0]
            options?: Parameters<typeof client.listFleets.post>[1]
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
    const mutationDefaults = getPostListFleetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostListWebsiteAuthorizationProvidersMutationKey() {
  return [
    'listWebsiteAuthorizationProviders',
    '/listWebsiteAuthorizationProviders',
    'POST',
  ] as const
}

export function getPostListWebsiteAuthorizationProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listWebsiteAuthorizationProviders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listWebsiteAuthorizationProviders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listWebsiteAuthorizationProviders.post>[0]
      options?: Parameters<typeof client.listWebsiteAuthorizationProviders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWebsiteAuthorizationProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listWebsiteAuthorizationProviders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListWebsiteAuthorizationProviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listWebsiteAuthorizationProviders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listWebsiteAuthorizationProviders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listWebsiteAuthorizationProviders.post>[0]
            options?: Parameters<typeof client.listWebsiteAuthorizationProviders.post>[1]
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
    const mutationDefaults = getPostListWebsiteAuthorizationProvidersMutationOptions<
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

export function getPostListWebsiteCertificateAuthoritiesMutationKey() {
  return [
    'listWebsiteCertificateAuthorities',
    '/listWebsiteCertificateAuthorities',
    'POST',
  ] as const
}

export function getPostListWebsiteCertificateAuthoritiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listWebsiteCertificateAuthorities.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.listWebsiteCertificateAuthorities.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.listWebsiteCertificateAuthorities.post>[0]
      options?: Parameters<typeof client.listWebsiteCertificateAuthorities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListWebsiteCertificateAuthoritiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listWebsiteCertificateAuthorities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListWebsiteCertificateAuthorities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.listWebsiteCertificateAuthorities.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.listWebsiteCertificateAuthorities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.listWebsiteCertificateAuthorities.post>[0]
            options?: Parameters<typeof client.listWebsiteCertificateAuthorities.post>[1]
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
    const mutationDefaults = getPostListWebsiteCertificateAuthoritiesMutationOptions<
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

export function getPostRestoreDomainAccessMutationKey() {
  return ['restoreDomainAccess', '/restoreDomainAccess', 'POST'] as const
}

export function getPostRestoreDomainAccessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restoreDomainAccess.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restoreDomainAccess.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.restoreDomainAccess.post>[0]
      options?: Parameters<typeof client.restoreDomainAccess.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestoreDomainAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restoreDomainAccess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRestoreDomainAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.restoreDomainAccess.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.restoreDomainAccess.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.restoreDomainAccess.post>[0]
            options?: Parameters<typeof client.restoreDomainAccess.post>[1]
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
    const mutationDefaults = getPostRestoreDomainAccessMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRevokeDomainAccessMutationKey() {
  return ['revokeDomainAccess', '/revokeDomainAccess', 'POST'] as const
}

export function getPostRevokeDomainAccessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.revokeDomainAccess.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.revokeDomainAccess.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.revokeDomainAccess.post>[0]
      options?: Parameters<typeof client.revokeDomainAccess.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRevokeDomainAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.revokeDomainAccess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRevokeDomainAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.revokeDomainAccess.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.revokeDomainAccess.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.revokeDomainAccess.post>[0]
            options?: Parameters<typeof client.revokeDomainAccess.post>[1]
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
    const mutationDefaults = getPostRevokeDomainAccessMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSignOutUserMutationKey() {
  return ['signOutUser', '/signOutUser', 'POST'] as const
}

export function getPostSignOutUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signOutUser.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signOutUser.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.signOutUser.post>[0]
      options?: Parameters<typeof client.signOutUser.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignOutUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signOutUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignOutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.signOutUser.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.signOutUser.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.signOutUser.post>[0]
            options?: Parameters<typeof client.signOutUser.post>[1]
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
    const mutationDefaults = getPostSignOutUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateAuditStreamConfigurationMutationKey() {
  return ['updateAuditStreamConfiguration', '/updateAuditStreamConfiguration', 'POST'] as const
}

export function getPostUpdateAuditStreamConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateAuditStreamConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateAuditStreamConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateAuditStreamConfiguration.post>[0]
      options?: Parameters<typeof client.updateAuditStreamConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateAuditStreamConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateAuditStreamConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateAuditStreamConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateAuditStreamConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateAuditStreamConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateAuditStreamConfiguration.post>[0]
            options?: Parameters<typeof client.updateAuditStreamConfiguration.post>[1]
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
    const mutationDefaults = getPostUpdateAuditStreamConfigurationMutationOptions<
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

export function getPostUpdateCompanyNetworkConfigurationMutationKey() {
  return [
    'updateCompanyNetworkConfiguration',
    '/updateCompanyNetworkConfiguration',
    'POST',
  ] as const
}

export function getPostUpdateCompanyNetworkConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateCompanyNetworkConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateCompanyNetworkConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateCompanyNetworkConfiguration.post>[0]
      options?: Parameters<typeof client.updateCompanyNetworkConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateCompanyNetworkConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateCompanyNetworkConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateCompanyNetworkConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateCompanyNetworkConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateCompanyNetworkConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateCompanyNetworkConfiguration.post>[0]
            options?: Parameters<typeof client.updateCompanyNetworkConfiguration.post>[1]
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
    const mutationDefaults = getPostUpdateCompanyNetworkConfigurationMutationOptions<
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

export function getPostUpdateDevicePolicyConfigurationMutationKey() {
  return ['updateDevicePolicyConfiguration', '/updateDevicePolicyConfiguration', 'POST'] as const
}

export function getPostUpdateDevicePolicyConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateDevicePolicyConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateDevicePolicyConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateDevicePolicyConfiguration.post>[0]
      options?: Parameters<typeof client.updateDevicePolicyConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateDevicePolicyConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateDevicePolicyConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateDevicePolicyConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateDevicePolicyConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateDevicePolicyConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateDevicePolicyConfiguration.post>[0]
            options?: Parameters<typeof client.updateDevicePolicyConfiguration.post>[1]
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
    const mutationDefaults = getPostUpdateDevicePolicyConfigurationMutationOptions<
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

export function getPostUpdateDomainMetadataMutationKey() {
  return ['updateDomainMetadata', '/updateDomainMetadata', 'POST'] as const
}

export function getPostUpdateDomainMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.updateDomainMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.updateDomainMetadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.updateDomainMetadata.post>[0]
      options?: Parameters<typeof client.updateDomainMetadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateDomainMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateDomainMetadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateDomainMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.updateDomainMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateDomainMetadata.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateDomainMetadata.post>[0]
            options?: Parameters<typeof client.updateDomainMetadata.post>[1]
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
    const mutationDefaults = getPostUpdateDomainMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateFleetMetadataMutationKey() {
  return ['UpdateFleetMetadata', '/UpdateFleetMetadata', 'POST'] as const
}

export function getPostUpdateFleetMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateFleetMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.UpdateFleetMetadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.UpdateFleetMetadata.post>[0]
      options?: Parameters<typeof client.UpdateFleetMetadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateFleetMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.UpdateFleetMetadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateFleetMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.UpdateFleetMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.UpdateFleetMetadata.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.UpdateFleetMetadata.post>[0]
            options?: Parameters<typeof client.UpdateFleetMetadata.post>[1]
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
    const mutationDefaults = getPostUpdateFleetMetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUpdateIdentityProviderConfigurationMutationKey() {
  return [
    'updateIdentityProviderConfiguration',
    '/updateIdentityProviderConfiguration',
    'POST',
  ] as const
}

export function getPostUpdateIdentityProviderConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateIdentityProviderConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.updateIdentityProviderConfiguration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.updateIdentityProviderConfiguration.post>[0]
      options?: Parameters<typeof client.updateIdentityProviderConfiguration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateIdentityProviderConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.updateIdentityProviderConfiguration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUpdateIdentityProviderConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.updateIdentityProviderConfiguration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.updateIdentityProviderConfiguration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.updateIdentityProviderConfiguration.post>[0]
            options?: Parameters<typeof client.updateIdentityProviderConfiguration.post>[1]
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
    const mutationDefaults = getPostUpdateIdentityProviderConfigurationMutationOptions<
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
