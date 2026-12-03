import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetACMPrivateCACreateCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportKey() {
  return ['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport'] as const
}

export function getXAmzTargetACMPrivateCACreatePermissionKey() {
  return ['#X-Amz-Target=ACMPrivateCA.CreatePermission'] as const
}

export function getXAmzTargetACMPrivateCADeleteCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCADeletePermissionKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DeletePermission'] as const
}

export function getXAmzTargetACMPrivateCADeletePolicyKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DeletePolicy'] as const
}

export function getXAmzTargetACMPrivateCADescribeCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportKey() {
  return ['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport'] as const
}

export function getXAmzTargetACMPrivateCAGetCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.GetCertificate'] as const
}

export function getXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate'] as const
}

export function getXAmzTargetACMPrivateCAGetCertificateAuthorityCsrKey() {
  return ['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr'] as const
}

export function getXAmzTargetACMPrivateCAGetPolicyKey() {
  return ['#X-Amz-Target=ACMPrivateCA.GetPolicy'] as const
}

export function getXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate'] as const
}

export function getXAmzTargetACMPrivateCAIssueCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.IssueCertificate'] as const
}

export function getXAmzTargetACMPrivateCAListCertificateAuthoritiesKey() {
  return ['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities'] as const
}

export function getXAmzTargetACMPrivateCAListPermissionsKey() {
  return ['#X-Amz-Target=ACMPrivateCA.ListPermissions'] as const
}

export function getXAmzTargetACMPrivateCAListTagsKey() {
  return ['#X-Amz-Target=ACMPrivateCA.ListTags'] as const
}

export function getXAmzTargetACMPrivateCAPutPolicyKey() {
  return ['#X-Amz-Target=ACMPrivateCA.PutPolicy'] as const
}

export function getXAmzTargetACMPrivateCARestoreCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCARevokeCertificateKey() {
  return ['#X-Amz-Target=ACMPrivateCA.RevokeCertificate'] as const
}

export function getXAmzTargetACMPrivateCATagCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCAUntagCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority'] as const
}

export function getXAmzTargetACMPrivateCAUpdateCertificateAuthorityKey() {
  return ['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority'] as const
}

export function getPostXAmzTargetACMPrivateCACreateCertificateAuthorityMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCACreateCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCACreateCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCACreateCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthority']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCACreateCertificateAuthorityMutationOptions<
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

export function getPostXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport',
    '/#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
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
          (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreateCertificateAuthorityAuditReport']['post']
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
      getPostXAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportMutationOptions<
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

export function getPostXAmzTargetACMPrivateCACreatePermissionMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.CreatePermission',
    '/#X-Amz-Target=ACMPrivateCA.CreatePermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCACreatePermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCACreatePermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.CreatePermission'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCACreatePermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.CreatePermission']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCACreatePermissionMutationOptions<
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

export function getPostXAmzTargetACMPrivateCADeleteCertificateAuthorityMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCADeleteCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCADeleteCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCADeleteCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeleteCertificateAuthority']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCADeleteCertificateAuthorityMutationOptions<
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

export function getPostXAmzTargetACMPrivateCADeletePermissionMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DeletePermission',
    '/#X-Amz-Target=ACMPrivateCA.DeletePermission',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCADeletePermissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCADeletePermissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.DeletePermission'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCADeletePermission<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePermission']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCADeletePermissionMutationOptions<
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

export function getPostXAmzTargetACMPrivateCADeletePolicyMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DeletePolicy',
    '/#X-Amz-Target=ACMPrivateCA.DeletePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCADeletePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCADeletePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.DeletePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCADeletePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DeletePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCADeletePolicyMutationOptions<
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

export function getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCADescribeCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthority']['post']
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
      getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityMutationOptions<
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

export function getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
    '/#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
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
          (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.DescribeCertificateAuthorityAuditReport']['post']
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
      getPostXAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAGetCertificateMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.GetCertificate',
    '/#X-Amz-Target=ACMPrivateCA.GetCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAGetCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAGetCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.GetCertificate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAGetCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificate']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAGetCertificateMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
    '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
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
          (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAGetCertificateAuthorityCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate']['post']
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
      getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCertificateMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCsrMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr',
    '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCsrMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCsrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAGetCertificateAuthorityCsr<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCsr']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAGetCertificateAuthorityCsrMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAGetPolicyMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.GetPolicy',
    '/#X-Amz-Target=ACMPrivateCA.GetPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAGetPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAGetPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.GetPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAGetPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.GetPolicy']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAGetPolicyMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate',
    '/#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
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
          (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAImportCertificateAuthorityCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ImportCertificateAuthorityCertificate']['post']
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
      getPostXAmzTargetACMPrivateCAImportCertificateAuthorityCertificateMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAIssueCertificateMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.IssueCertificate',
    '/#X-Amz-Target=ACMPrivateCA.IssueCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAIssueCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAIssueCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.IssueCertificate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAIssueCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.IssueCertificate']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAIssueCertificateMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAListCertificateAuthoritiesMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities',
    '/#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAListCertificateAuthoritiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAListCertificateAuthoritiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAListCertificateAuthorities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAListCertificateAuthoritiesMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAListPermissionsMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.ListPermissions',
    '/#X-Amz-Target=ACMPrivateCA.ListPermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAListPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAListPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.ListPermissions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAListPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.ListPermissions']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAListPermissionsMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAListTagsMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.ListTags',
    '/#X-Amz-Target=ACMPrivateCA.ListTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAListTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAListTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.ListTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAListTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.ListTags']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAListTagsMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAPutPolicyMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.PutPolicy',
    '/#X-Amz-Target=ACMPrivateCA.PutPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAPutPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAPutPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.PutPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAPutPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.PutPolicy']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAPutPolicyMutationOptions<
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

export function getPostXAmzTargetACMPrivateCARestoreCertificateAuthorityMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCARestoreCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCARestoreCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCARestoreCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.RestoreCertificateAuthority']['post']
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
      getPostXAmzTargetACMPrivateCARestoreCertificateAuthorityMutationOptions<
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

export function getPostXAmzTargetACMPrivateCARevokeCertificateMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.RevokeCertificate',
    '/#X-Amz-Target=ACMPrivateCA.RevokeCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCARevokeCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCARevokeCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=ACMPrivateCA.RevokeCertificate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCARevokeCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.RevokeCertificate']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCARevokeCertificateMutationOptions<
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

export function getPostXAmzTargetACMPrivateCATagCertificateAuthorityMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCATagCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCATagCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCATagCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCATagCertificateAuthorityMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAUntagCertificateAuthorityMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAUntagCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAUntagCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAUntagCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.UntagCertificateAuthority']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAUntagCertificateAuthorityMutationOptions<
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

export function getPostXAmzTargetACMPrivateCAUpdateCertificateAuthorityMutationKey() {
  return [
    '#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority',
    '/#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority',
    'POST',
  ] as const
}

export function getPostXAmzTargetACMPrivateCAUpdateCertificateAuthorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetACMPrivateCAUpdateCertificateAuthorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetACMPrivateCAUpdateCertificateAuthority<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']>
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
                (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ACMPrivateCA.UpdateCertificateAuthority']['post']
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
    const mutationDefaults = getPostXAmzTargetACMPrivateCAUpdateCertificateAuthorityMutationOptions<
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
