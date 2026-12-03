import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getXAmzTargetCertificateManagerAddTagsToCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.AddTagsToCertificate'] as const
}

export function getXAmzTargetCertificateManagerDeleteCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.DeleteCertificate'] as const
}

export function getXAmzTargetCertificateManagerDescribeCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.DescribeCertificate'] as const
}

export function getXAmzTargetCertificateManagerExportCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.ExportCertificate'] as const
}

export function getXAmzTargetCertificateManagerGetAccountConfigurationKey() {
  return ['#X-Amz-Target=CertificateManager.GetAccountConfiguration'] as const
}

export function getXAmzTargetCertificateManagerGetCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.GetCertificate'] as const
}

export function getXAmzTargetCertificateManagerImportCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.ImportCertificate'] as const
}

export function getXAmzTargetCertificateManagerListCertificatesKey() {
  return ['#X-Amz-Target=CertificateManager.ListCertificates'] as const
}

export function getXAmzTargetCertificateManagerListTagsForCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.ListTagsForCertificate'] as const
}

export function getXAmzTargetCertificateManagerPutAccountConfigurationKey() {
  return ['#X-Amz-Target=CertificateManager.PutAccountConfiguration'] as const
}

export function getXAmzTargetCertificateManagerRemoveTagsFromCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate'] as const
}

export function getXAmzTargetCertificateManagerRenewCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.RenewCertificate'] as const
}

export function getXAmzTargetCertificateManagerRequestCertificateKey() {
  return ['#X-Amz-Target=CertificateManager.RequestCertificate'] as const
}

export function getXAmzTargetCertificateManagerResendValidationEmailKey() {
  return ['#X-Amz-Target=CertificateManager.ResendValidationEmail'] as const
}

export function getXAmzTargetCertificateManagerUpdateCertificateOptionsKey() {
  return ['#X-Amz-Target=CertificateManager.UpdateCertificateOptions'] as const
}

export function getPostXAmzTargetCertificateManagerAddTagsToCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.AddTagsToCertificate',
    '/#X-Amz-Target=CertificateManager.AddTagsToCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerAddTagsToCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerAddTagsToCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.AddTagsToCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerAddTagsToCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.AddTagsToCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerAddTagsToCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerDeleteCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.DeleteCertificate',
    '/#X-Amz-Target=CertificateManager.DeleteCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerDeleteCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerDeleteCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.DeleteCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerDeleteCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.DeleteCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerDeleteCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerDescribeCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.DescribeCertificate',
    '/#X-Amz-Target=CertificateManager.DescribeCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerDescribeCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerDescribeCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.DescribeCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerDescribeCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.DescribeCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerDescribeCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerExportCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.ExportCertificate',
    '/#X-Amz-Target=CertificateManager.ExportCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerExportCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerExportCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.ExportCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerExportCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ExportCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerExportCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerGetAccountConfigurationMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.GetAccountConfiguration',
    '/#X-Amz-Target=CertificateManager.GetAccountConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerGetAccountConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerGetAccountConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.GetAccountConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerGetAccountConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.GetAccountConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostXAmzTargetCertificateManagerGetAccountConfigurationMutationOptions<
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

export function getPostXAmzTargetCertificateManagerGetCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.GetCertificate',
    '/#X-Amz-Target=CertificateManager.GetCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerGetCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerGetCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CertificateManager.GetCertificate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerGetCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.GetCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerGetCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerImportCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.ImportCertificate',
    '/#X-Amz-Target=CertificateManager.ImportCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerImportCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerImportCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.ImportCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerImportCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ImportCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerImportCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerListCertificatesMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.ListCertificates',
    '/#X-Amz-Target=CertificateManager.ListCertificates',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerListCertificatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerListCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.ListCertificates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerListCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ListCertificates']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerListCertificatesMutationOptions<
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

export function getPostXAmzTargetCertificateManagerListTagsForCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.ListTagsForCertificate',
    '/#X-Amz-Target=CertificateManager.ListTagsForCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerListTagsForCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerListTagsForCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.ListTagsForCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerListTagsForCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ListTagsForCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerListTagsForCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerPutAccountConfigurationMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.PutAccountConfiguration',
    '/#X-Amz-Target=CertificateManager.PutAccountConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerPutAccountConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerPutAccountConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.PutAccountConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerPutAccountConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.PutAccountConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostXAmzTargetCertificateManagerPutAccountConfigurationMutationOptions<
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

export function getPostXAmzTargetCertificateManagerRemoveTagsFromCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate',
    '/#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerRemoveTagsFromCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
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
          (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerRemoveTagsFromCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerRemoveTagsFromCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RemoveTagsFromCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostXAmzTargetCertificateManagerRemoveTagsFromCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerRenewCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.RenewCertificate',
    '/#X-Amz-Target=CertificateManager.RenewCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerRenewCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerRenewCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.RenewCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerRenewCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RenewCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerRenewCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerRequestCertificateMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.RequestCertificate',
    '/#X-Amz-Target=CertificateManager.RequestCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerRequestCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerRequestCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.RequestCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerRequestCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.RequestCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerRequestCertificateMutationOptions<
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

export function getPostXAmzTargetCertificateManagerResendValidationEmailMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.ResendValidationEmail',
    '/#X-Amz-Target=CertificateManager.ResendValidationEmail',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerResendValidationEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerResendValidationEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.ResendValidationEmail'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerResendValidationEmail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.ResendValidationEmail']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetCertificateManagerResendValidationEmailMutationOptions<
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

export function getPostXAmzTargetCertificateManagerUpdateCertificateOptionsMutationKey() {
  return [
    '#X-Amz-Target=CertificateManager.UpdateCertificateOptions',
    '/#X-Amz-Target=CertificateManager.UpdateCertificateOptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetCertificateManagerUpdateCertificateOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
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
          (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCertificateManagerUpdateCertificateOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CertificateManager.UpdateCertificateOptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetCertificateManagerUpdateCertificateOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CertificateManager.UpdateCertificateOptions']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostXAmzTargetCertificateManagerUpdateCertificateOptionsMutationOptions<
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
