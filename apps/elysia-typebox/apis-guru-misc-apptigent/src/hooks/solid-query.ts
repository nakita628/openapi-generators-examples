import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAddToCollectionKey() {
  return ['AddToCollection'] as const
}

export function getCSVtoJSONKey() {
  return ['CSVtoJSON'] as const
}

export function getCalculateAbsoluteKey() {
  return ['CalculateAbsolute'] as const
}

export function getCalculateAdditionKey() {
  return ['CalculateAddition'] as const
}

export function getCalculateAverageKey() {
  return ['CalculateAverage'] as const
}

export function getCalculateCosineKey() {
  return ['CalculateCosine'] as const
}

export function getCalculateDivisionKey() {
  return ['CalculateDivision'] as const
}

export function getCalculateLogarithmKey() {
  return ['CalculateLogarithm'] as const
}

export function getCalculateMedianKey() {
  return ['CalculateMedian'] as const
}

export function getCalculateMinMaxKey() {
  return ['CalculateMinMax'] as const
}

export function getCalculateModuloKey() {
  return ['CalculateModulo'] as const
}

export function getCalculateMultiplicationKey() {
  return ['CalculateMultiplication'] as const
}

export function getCalculateNthRootKey() {
  return ['CalculateNthRoot'] as const
}

export function getCalculatePowerKey() {
  return ['CalculatePower'] as const
}

export function getCalculateSineKey() {
  return ['CalculateSine'] as const
}

export function getCalculateSquareRootKey() {
  return ['CalculateSquareRoot'] as const
}

export function getCalculateSubtractionKey() {
  return ['CalculateSubtraction'] as const
}

export function getCalculateSumKey() {
  return ['CalculateSum'] as const
}

export function getCalculateTangentKey() {
  return ['CalculateTangent'] as const
}

export function getCalculateVarianceKey() {
  return ['CalculateVariance'] as const
}

export function getCollectionContainsNumberKey() {
  return ['CollectionContainsNumber'] as const
}

export function getCollectionContainsStringKey() {
  return ['CollectionContainsString'] as const
}

export function getCollectionEndsWithStringKey() {
  return ['CollectionEndsWithString'] as const
}

export function getCollectionStartsWithStringKey() {
  return ['CollectionStartsWithString'] as const
}

export function getCollectionToJSONKey() {
  return ['CollectionToJSON'] as const
}

export function getCollectionToXMLKey() {
  return ['CollectionToXML'] as const
}

export function getCompareStringsKey() {
  return ['CompareStrings'] as const
}

export function getContainsStringKey() {
  return ['ContainsString'] as const
}

export function getConvertAngleKey() {
  return ['ConvertAngle'] as const
}

export function getConvertAreaKey() {
  return ['ConvertArea'] as const
}

export function getConvertCaseKey() {
  return ['ConvertCase'] as const
}

export function getConvertCurrencyKey() {
  return ['ConvertCurrency'] as const
}

export function getConvertDistanceKey() {
  return ['ConvertDistance'] as const
}

export function getConvertDurationKey() {
  return ['ConvertDuration'] as const
}

export function getConvertEnergyKey() {
  return ['ConvertEnergy'] as const
}

export function getConvertImageKey() {
  return ['ConvertImage'] as const
}

export function getConvertPowerKey() {
  return ['ConvertPower'] as const
}

export function getConvertSpeedKey() {
  return ['ConvertSpeed'] as const
}

export function getConvertTemperatureKey() {
  return ['ConvertTemperature'] as const
}

export function getConvertVolumeKey() {
  return ['ConvertVolume'] as const
}

export function getConvertWeightKey() {
  return ['ConvertWeight'] as const
}

export function getCountCollectionKey() {
  return ['CountCollection'] as const
}

export function getCropImageKey() {
  return ['CropImage'] as const
}

export function getDateTimeDifferenceKey() {
  return ['DateTimeDifference'] as const
}

export function getDateTimeInfoKey() {
  return ['DateTimeInfo'] as const
}

export function getDecodeStringKey() {
  return ['DecodeString'] as const
}

export function getEncodeStringKey() {
  return ['EncodeString'] as const
}

export function getFileToStringKey() {
  return ['FileToString'] as const
}

export function getFilterCollectionKey() {
  return ['FilterCollection'] as const
}

export function getFlipImageKey() {
  return ['FlipImage'] as const
}

export function getFormatCurrencyKey() {
  return ['FormatCurrency'] as const
}

export function getFormatDateTimeKey() {
  return ['FormatDateTime'] as const
}

export function getGenerateGuidKey() {
  return ['GenerateGuid'] as const
}

export function getGenerateHashKey() {
  return ['GenerateHash'] as const
}

export function getGenerateQRCodeKey() {
  return ['GenerateQRCode'] as const
}

export function getJSONtoCSVKey() {
  return ['JSONtoCSV'] as const
}

export function getJSONtoHTMLKey() {
  return ['JSONtoHTML'] as const
}

export function getJSONtoXMLKey() {
  return ['JSONtoXML'] as const
}

export function getJoinStringsKey() {
  return ['JoinStrings'] as const
}

export function getMarketIndexKey() {
  return ['MarketIndex'] as const
}

export function getQueryJSONKey() {
  return ['QueryJSON'] as const
}

export function getQueryXMLKey() {
  return ['QueryXML'] as const
}

export function getRandomNumberKey() {
  return ['RandomNumber'] as const
}

export function getRedactStringKey() {
  return ['RedactString'] as const
}

export function getRemoveFromCollectionKey() {
  return ['RemoveFromCollection'] as const
}

export function getReplaceStringKey() {
  return ['ReplaceString'] as const
}

export function getReplaceValuesInCollectionKey() {
  return ['ReplaceValuesInCollection'] as const
}

export function getResizeImageKey() {
  return ['ResizeImage'] as const
}

export function getRotateImageKey() {
  return ['RotateImage'] as const
}

export function getRoundNumberKey() {
  return ['RoundNumber'] as const
}

export function getShortenLinkKey() {
  return ['ShortenLink'] as const
}

export function getSortCollectionKey() {
  return ['SortCollection'] as const
}

export function getSpeechToTextKey() {
  return ['SpeechToText'] as const
}

export function getSplitCollectionKey() {
  return ['SplitCollection'] as const
}

export function getSplitStringKey() {
  return ['SplitString'] as const
}

export function getStandardDeviationKey() {
  return ['StandardDeviation'] as const
}

export function getStockPricesKey() {
  return ['StockPrices'] as const
}

export function getStringToFileKey() {
  return ['StringToFile'] as const
}

export function getTextToSpeechKey() {
  return ['TextToSpeech'] as const
}

export function getTranslateStringKey() {
  return ['TranslateString'] as const
}

export function getTrimStringKey() {
  return ['TrimString'] as const
}

export function getURLDecodeKey() {
  return ['URLDecode'] as const
}

export function getURLEncodeKey() {
  return ['URLEncode'] as const
}

export function getValidateEmailKey() {
  return ['ValidateEmail'] as const
}

export function getVerifyHashKey() {
  return ['VerifyHash'] as const
}

export function getWatermarkImageKey() {
  return ['WatermarkImage'] as const
}

export function getWorldTimeKey() {
  return ['WorldTime'] as const
}

export function getXMLtoJSONKey() {
  return ['XMLtoJSON'] as const
}

export function getPostAddToCollectionMutationKey() {
  return ['AddToCollection', '/AddToCollection', 'POST'] as const
}

export function getPostAddToCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.AddToCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.AddToCollection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.AddToCollection.post>[0]
      options?: Parameters<typeof client.AddToCollection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddToCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.AddToCollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAddToCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.AddToCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.AddToCollection.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.AddToCollection.post>[0]
            options?: Parameters<typeof client.AddToCollection.post>[1]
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
    const mutationDefaults = getPostAddToCollectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCSVtoJSONMutationKey() {
  return ['CSVtoJSON', '/CSVtoJSON', 'POST'] as const
}

export function getPostCSVtoJSONMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CSVtoJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CSVtoJSON.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CSVtoJSON.post>[0]
      options?: Parameters<typeof client.CSVtoJSON.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCSVtoJSONMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CSVtoJSON.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCSVtoJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.CSVtoJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CSVtoJSON.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CSVtoJSON.post>[0]
            options?: Parameters<typeof client.CSVtoJSON.post>[1]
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
    const mutationDefaults = getPostCSVtoJSONMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateAbsoluteMutationKey() {
  return ['CalculateAbsolute', '/CalculateAbsolute', 'POST'] as const
}

export function getPostCalculateAbsoluteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAbsolute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateAbsolute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateAbsolute.post>[0]
      options?: Parameters<typeof client.CalculateAbsolute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateAbsoluteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateAbsolute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateAbsolute<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAbsolute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateAbsolute.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateAbsolute.post>[0]
            options?: Parameters<typeof client.CalculateAbsolute.post>[1]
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
    const mutationDefaults = getPostCalculateAbsoluteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateAdditionMutationKey() {
  return ['CalculateAddition', '/CalculateAddition', 'POST'] as const
}

export function getPostCalculateAdditionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAddition.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateAddition.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateAddition.post>[0]
      options?: Parameters<typeof client.CalculateAddition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateAdditionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateAddition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateAddition<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAddition.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateAddition.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateAddition.post>[0]
            options?: Parameters<typeof client.CalculateAddition.post>[1]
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
    const mutationDefaults = getPostCalculateAdditionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateAverageMutationKey() {
  return ['CalculateAverage', '/CalculateAverage', 'POST'] as const
}

export function getPostCalculateAverageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAverage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateAverage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateAverage.post>[0]
      options?: Parameters<typeof client.CalculateAverage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateAverageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateAverage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateAverage<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateAverage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateAverage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateAverage.post>[0]
            options?: Parameters<typeof client.CalculateAverage.post>[1]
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
    const mutationDefaults = getPostCalculateAverageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateCosineMutationKey() {
  return ['CalculateCosine', '/CalculateCosine', 'POST'] as const
}

export function getPostCalculateCosineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateCosine.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateCosine.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateCosine.post>[0]
      options?: Parameters<typeof client.CalculateCosine.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateCosineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateCosine.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateCosine<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateCosine.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CalculateCosine.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateCosine.post>[0]
            options?: Parameters<typeof client.CalculateCosine.post>[1]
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
    const mutationDefaults = getPostCalculateCosineMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateDivisionMutationKey() {
  return ['CalculateDivision', '/CalculateDivision', 'POST'] as const
}

export function getPostCalculateDivisionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateDivision.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateDivision.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateDivision.post>[0]
      options?: Parameters<typeof client.CalculateDivision.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateDivisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateDivision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateDivision<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateDivision.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateDivision.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateDivision.post>[0]
            options?: Parameters<typeof client.CalculateDivision.post>[1]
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
    const mutationDefaults = getPostCalculateDivisionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateLogarithmMutationKey() {
  return ['CalculateLogarithm', '/CalculateLogarithm', 'POST'] as const
}

export function getPostCalculateLogarithmMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateLogarithm.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateLogarithm.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateLogarithm.post>[0]
      options?: Parameters<typeof client.CalculateLogarithm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateLogarithmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateLogarithm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateLogarithm<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateLogarithm.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateLogarithm.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateLogarithm.post>[0]
            options?: Parameters<typeof client.CalculateLogarithm.post>[1]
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
    const mutationDefaults = getPostCalculateLogarithmMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateMedianMutationKey() {
  return ['CalculateMedian', '/CalculateMedian', 'POST'] as const
}

export function getPostCalculateMedianMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMedian.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateMedian.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateMedian.post>[0]
      options?: Parameters<typeof client.CalculateMedian.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateMedianMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateMedian.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateMedian<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMedian.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CalculateMedian.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateMedian.post>[0]
            options?: Parameters<typeof client.CalculateMedian.post>[1]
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
    const mutationDefaults = getPostCalculateMedianMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateMinMaxMutationKey() {
  return ['CalculateMinMax', '/CalculateMinMax', 'POST'] as const
}

export function getPostCalculateMinMaxMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMinMax.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateMinMax.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateMinMax.post>[0]
      options?: Parameters<typeof client.CalculateMinMax.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateMinMaxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateMinMax.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateMinMax<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMinMax.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CalculateMinMax.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateMinMax.post>[0]
            options?: Parameters<typeof client.CalculateMinMax.post>[1]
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
    const mutationDefaults = getPostCalculateMinMaxMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateModuloMutationKey() {
  return ['CalculateModulo', '/CalculateModulo', 'POST'] as const
}

export function getPostCalculateModuloMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateModulo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateModulo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateModulo.post>[0]
      options?: Parameters<typeof client.CalculateModulo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateModuloMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateModulo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateModulo<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateModulo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CalculateModulo.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateModulo.post>[0]
            options?: Parameters<typeof client.CalculateModulo.post>[1]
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
    const mutationDefaults = getPostCalculateModuloMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateMultiplicationMutationKey() {
  return ['CalculateMultiplication', '/CalculateMultiplication', 'POST'] as const
}

export function getPostCalculateMultiplicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMultiplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CalculateMultiplication.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateMultiplication.post>[0]
      options?: Parameters<typeof client.CalculateMultiplication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateMultiplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateMultiplication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateMultiplication<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateMultiplication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateMultiplication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateMultiplication.post>[0]
            options?: Parameters<typeof client.CalculateMultiplication.post>[1]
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
    const mutationDefaults = getPostCalculateMultiplicationMutationOptions<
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

export function getPostCalculateNthRootMutationKey() {
  return ['CalculateNthRoot', '/CalculateNthRoot', 'POST'] as const
}

export function getPostCalculateNthRootMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateNthRoot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateNthRoot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateNthRoot.post>[0]
      options?: Parameters<typeof client.CalculateNthRoot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateNthRootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateNthRoot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateNthRoot<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateNthRoot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateNthRoot.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateNthRoot.post>[0]
            options?: Parameters<typeof client.CalculateNthRoot.post>[1]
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
    const mutationDefaults = getPostCalculateNthRootMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculatePowerMutationKey() {
  return ['CalculatePower', '/CalculatePower', 'POST'] as const
}

export function getPostCalculatePowerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculatePower.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculatePower.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculatePower.post>[0]
      options?: Parameters<typeof client.CalculatePower.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculatePowerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculatePower.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculatePower<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculatePower.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CalculatePower.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CalculatePower.post>[0]
            options?: Parameters<typeof client.CalculatePower.post>[1]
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
    const mutationDefaults = getPostCalculatePowerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateSineMutationKey() {
  return ['CalculateSine', '/CalculateSine', 'POST'] as const
}

export function getPostCalculateSineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSine.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateSine.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateSine.post>[0]
      options?: Parameters<typeof client.CalculateSine.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateSineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateSine.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateSine<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSine.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CalculateSine.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateSine.post>[0]
            options?: Parameters<typeof client.CalculateSine.post>[1]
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
    const mutationDefaults = getPostCalculateSineMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateSquareRootMutationKey() {
  return ['CalculateSquareRoot', '/CalculateSquareRoot', 'POST'] as const
}

export function getPostCalculateSquareRootMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSquareRoot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateSquareRoot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateSquareRoot.post>[0]
      options?: Parameters<typeof client.CalculateSquareRoot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateSquareRootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateSquareRoot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateSquareRoot<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSquareRoot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateSquareRoot.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateSquareRoot.post>[0]
            options?: Parameters<typeof client.CalculateSquareRoot.post>[1]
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
    const mutationDefaults = getPostCalculateSquareRootMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateSubtractionMutationKey() {
  return ['CalculateSubtraction', '/CalculateSubtraction', 'POST'] as const
}

export function getPostCalculateSubtractionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSubtraction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateSubtraction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateSubtraction.post>[0]
      options?: Parameters<typeof client.CalculateSubtraction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateSubtractionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateSubtraction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateSubtraction<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSubtraction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateSubtraction.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateSubtraction.post>[0]
            options?: Parameters<typeof client.CalculateSubtraction.post>[1]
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
    const mutationDefaults = getPostCalculateSubtractionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateSumMutationKey() {
  return ['CalculateSum', '/CalculateSum', 'POST'] as const
}

export function getPostCalculateSumMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSum.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateSum.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateSum.post>[0]
      options?: Parameters<typeof client.CalculateSum.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateSumMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateSum.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateSum<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateSum.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CalculateSum.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateSum.post>[0]
            options?: Parameters<typeof client.CalculateSum.post>[1]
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
    const mutationDefaults = getPostCalculateSumMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateTangentMutationKey() {
  return ['CalculateTangent', '/CalculateTangent', 'POST'] as const
}

export function getPostCalculateTangentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateTangent.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateTangent.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateTangent.post>[0]
      options?: Parameters<typeof client.CalculateTangent.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateTangentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateTangent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateTangent<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateTangent.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateTangent.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateTangent.post>[0]
            options?: Parameters<typeof client.CalculateTangent.post>[1]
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
    const mutationDefaults = getPostCalculateTangentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCalculateVarianceMutationKey() {
  return ['CalculateVariance', '/CalculateVariance', 'POST'] as const
}

export function getPostCalculateVarianceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateVariance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CalculateVariance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CalculateVariance.post>[0]
      options?: Parameters<typeof client.CalculateVariance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateVarianceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CalculateVariance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCalculateVariance<
  TError = Exclude<Awaited<ReturnType<typeof client.CalculateVariance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CalculateVariance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CalculateVariance.post>[0]
            options?: Parameters<typeof client.CalculateVariance.post>[1]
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
    const mutationDefaults = getPostCalculateVarianceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionContainsNumberMutationKey() {
  return ['CollectionContainsNumber', '/CollectionContainsNumber', 'POST'] as const
}

export function getPostCollectionContainsNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionContainsNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CollectionContainsNumber.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CollectionContainsNumber.post>[0]
      options?: Parameters<typeof client.CollectionContainsNumber.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionContainsNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CollectionContainsNumber.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionContainsNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionContainsNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CollectionContainsNumber.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CollectionContainsNumber.post>[0]
            options?: Parameters<typeof client.CollectionContainsNumber.post>[1]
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
    const mutationDefaults = getPostCollectionContainsNumberMutationOptions<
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

export function getPostCollectionContainsStringMutationKey() {
  return ['CollectionContainsString', '/CollectionContainsString', 'POST'] as const
}

export function getPostCollectionContainsStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionContainsString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CollectionContainsString.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CollectionContainsString.post>[0]
      options?: Parameters<typeof client.CollectionContainsString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionContainsStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CollectionContainsString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionContainsString<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionContainsString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CollectionContainsString.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CollectionContainsString.post>[0]
            options?: Parameters<typeof client.CollectionContainsString.post>[1]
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
    const mutationDefaults = getPostCollectionContainsStringMutationOptions<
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

export function getPostCollectionEndsWithStringMutationKey() {
  return ['CollectionEndsWithString', '/CollectionEndsWithString', 'POST'] as const
}

export function getPostCollectionEndsWithStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionEndsWithString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CollectionEndsWithString.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CollectionEndsWithString.post>[0]
      options?: Parameters<typeof client.CollectionEndsWithString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionEndsWithStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CollectionEndsWithString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionEndsWithString<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionEndsWithString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CollectionEndsWithString.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CollectionEndsWithString.post>[0]
            options?: Parameters<typeof client.CollectionEndsWithString.post>[1]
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
    const mutationDefaults = getPostCollectionEndsWithStringMutationOptions<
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

export function getPostCollectionStartsWithStringMutationKey() {
  return ['CollectionStartsWithString', '/CollectionStartsWithString', 'POST'] as const
}

export function getPostCollectionStartsWithStringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CollectionStartsWithString.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.CollectionStartsWithString.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.CollectionStartsWithString.post>[0]
      options?: Parameters<typeof client.CollectionStartsWithString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionStartsWithStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CollectionStartsWithString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionStartsWithString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.CollectionStartsWithString.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CollectionStartsWithString.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CollectionStartsWithString.post>[0]
            options?: Parameters<typeof client.CollectionStartsWithString.post>[1]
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
    const mutationDefaults = getPostCollectionStartsWithStringMutationOptions<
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

export function getPostCollectionToJSONMutationKey() {
  return ['CollectionToJSON', '/CollectionToJSON', 'POST'] as const
}

export function getPostCollectionToJSONMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionToJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CollectionToJSON.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CollectionToJSON.post>[0]
      options?: Parameters<typeof client.CollectionToJSON.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionToJSONMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CollectionToJSON.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionToJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionToJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.CollectionToJSON.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.CollectionToJSON.post>[0]
            options?: Parameters<typeof client.CollectionToJSON.post>[1]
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
    const mutationDefaults = getPostCollectionToJSONMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCollectionToXMLMutationKey() {
  return ['CollectionToXML', '/CollectionToXML', 'POST'] as const
}

export function getPostCollectionToXMLMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionToXML.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CollectionToXML.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CollectionToXML.post>[0]
      options?: Parameters<typeof client.CollectionToXML.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionToXMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CollectionToXML.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCollectionToXML<
  TError = Exclude<Awaited<ReturnType<typeof client.CollectionToXML.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CollectionToXML.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CollectionToXML.post>[0]
            options?: Parameters<typeof client.CollectionToXML.post>[1]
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
    const mutationDefaults = getPostCollectionToXMLMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCompareStringsMutationKey() {
  return ['CompareStrings', '/CompareStrings', 'POST'] as const
}

export function getPostCompareStringsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CompareStrings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CompareStrings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CompareStrings.post>[0]
      options?: Parameters<typeof client.CompareStrings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompareStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CompareStrings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCompareStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.CompareStrings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CompareStrings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CompareStrings.post>[0]
            options?: Parameters<typeof client.CompareStrings.post>[1]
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
    const mutationDefaults = getPostCompareStringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostContainsStringMutationKey() {
  return ['ContainsString', '/ContainsString', 'POST'] as const
}

export function getPostContainsStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ContainsString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ContainsString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ContainsString.post>[0]
      options?: Parameters<typeof client.ContainsString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContainsStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ContainsString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostContainsString<
  TError = Exclude<Awaited<ReturnType<typeof client.ContainsString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ContainsString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ContainsString.post>[0]
            options?: Parameters<typeof client.ContainsString.post>[1]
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
    const mutationDefaults = getPostContainsStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertAngleMutationKey() {
  return ['ConvertAngle', '/ConvertAngle', 'POST'] as const
}

export function getPostConvertAngleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertAngle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertAngle.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertAngle.post>[0]
      options?: Parameters<typeof client.ConvertAngle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertAngleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertAngle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertAngle<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertAngle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertAngle.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertAngle.post>[0]
            options?: Parameters<typeof client.ConvertAngle.post>[1]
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
    const mutationDefaults = getPostConvertAngleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertAreaMutationKey() {
  return ['ConvertArea', '/ConvertArea', 'POST'] as const
}

export function getPostConvertAreaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertArea.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertArea.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertArea.post>[0]
      options?: Parameters<typeof client.ConvertArea.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertAreaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertArea.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertArea<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertArea.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertArea.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertArea.post>[0]
            options?: Parameters<typeof client.ConvertArea.post>[1]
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
    const mutationDefaults = getPostConvertAreaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertCaseMutationKey() {
  return ['ConvertCase', '/ConvertCase', 'POST'] as const
}

export function getPostConvertCaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertCase.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertCase.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertCase.post>[0]
      options?: Parameters<typeof client.ConvertCase.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertCaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertCase.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertCase<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertCase.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertCase.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertCase.post>[0]
            options?: Parameters<typeof client.ConvertCase.post>[1]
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
    const mutationDefaults = getPostConvertCaseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertCurrencyMutationKey() {
  return ['ConvertCurrency', '/ConvertCurrency', 'POST'] as const
}

export function getPostConvertCurrencyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertCurrency.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertCurrency.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertCurrency.post>[0]
      options?: Parameters<typeof client.ConvertCurrency.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertCurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertCurrency.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertCurrency<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertCurrency.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertCurrency.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertCurrency.post>[0]
            options?: Parameters<typeof client.ConvertCurrency.post>[1]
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
    const mutationDefaults = getPostConvertCurrencyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertDistanceMutationKey() {
  return ['ConvertDistance', '/ConvertDistance', 'POST'] as const
}

export function getPostConvertDistanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertDistance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertDistance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertDistance.post>[0]
      options?: Parameters<typeof client.ConvertDistance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertDistanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertDistance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertDistance<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertDistance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertDistance.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertDistance.post>[0]
            options?: Parameters<typeof client.ConvertDistance.post>[1]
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
    const mutationDefaults = getPostConvertDistanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertDurationMutationKey() {
  return ['ConvertDuration', '/ConvertDuration', 'POST'] as const
}

export function getPostConvertDurationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertDuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertDuration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertDuration.post>[0]
      options?: Parameters<typeof client.ConvertDuration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertDurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertDuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertDuration<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertDuration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertDuration.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertDuration.post>[0]
            options?: Parameters<typeof client.ConvertDuration.post>[1]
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
    const mutationDefaults = getPostConvertDurationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertEnergyMutationKey() {
  return ['ConvertEnergy', '/ConvertEnergy', 'POST'] as const
}

export function getPostConvertEnergyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertEnergy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertEnergy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertEnergy.post>[0]
      options?: Parameters<typeof client.ConvertEnergy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertEnergyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertEnergy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertEnergy<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertEnergy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertEnergy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertEnergy.post>[0]
            options?: Parameters<typeof client.ConvertEnergy.post>[1]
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
    const mutationDefaults = getPostConvertEnergyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertImageMutationKey() {
  return ['ConvertImage', '/ConvertImage', 'POST'] as const
}

export function getPostConvertImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertImage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertImage.post>[0]
      options?: Parameters<typeof client.ConvertImage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertImage<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertImage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertImage.post>[0]
            options?: Parameters<typeof client.ConvertImage.post>[1]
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
    const mutationDefaults = getPostConvertImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertPowerMutationKey() {
  return ['ConvertPower', '/ConvertPower', 'POST'] as const
}

export function getPostConvertPowerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertPower.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertPower.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertPower.post>[0]
      options?: Parameters<typeof client.ConvertPower.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertPowerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertPower.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertPower<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertPower.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertPower.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertPower.post>[0]
            options?: Parameters<typeof client.ConvertPower.post>[1]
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
    const mutationDefaults = getPostConvertPowerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertSpeedMutationKey() {
  return ['ConvertSpeed', '/ConvertSpeed', 'POST'] as const
}

export function getPostConvertSpeedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertSpeed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertSpeed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertSpeed.post>[0]
      options?: Parameters<typeof client.ConvertSpeed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertSpeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertSpeed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertSpeed<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertSpeed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertSpeed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertSpeed.post>[0]
            options?: Parameters<typeof client.ConvertSpeed.post>[1]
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
    const mutationDefaults = getPostConvertSpeedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertTemperatureMutationKey() {
  return ['ConvertTemperature', '/ConvertTemperature', 'POST'] as const
}

export function getPostConvertTemperatureMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertTemperature.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertTemperature.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertTemperature.post>[0]
      options?: Parameters<typeof client.ConvertTemperature.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertTemperatureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertTemperature.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertTemperature<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertTemperature.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ConvertTemperature.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertTemperature.post>[0]
            options?: Parameters<typeof client.ConvertTemperature.post>[1]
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
    const mutationDefaults = getPostConvertTemperatureMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertVolumeMutationKey() {
  return ['ConvertVolume', '/ConvertVolume', 'POST'] as const
}

export function getPostConvertVolumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertVolume.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertVolume.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertVolume.post>[0]
      options?: Parameters<typeof client.ConvertVolume.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertVolume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertVolume<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertVolume.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertVolume.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertVolume.post>[0]
            options?: Parameters<typeof client.ConvertVolume.post>[1]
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
    const mutationDefaults = getPostConvertVolumeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConvertWeightMutationKey() {
  return ['ConvertWeight', '/ConvertWeight', 'POST'] as const
}

export function getPostConvertWeightMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertWeight.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ConvertWeight.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ConvertWeight.post>[0]
      options?: Parameters<typeof client.ConvertWeight.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConvertWeightMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ConvertWeight.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConvertWeight<
  TError = Exclude<Awaited<ReturnType<typeof client.ConvertWeight.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ConvertWeight.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ConvertWeight.post>[0]
            options?: Parameters<typeof client.ConvertWeight.post>[1]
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
    const mutationDefaults = getPostConvertWeightMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCountCollectionMutationKey() {
  return ['CountCollection', '/CountCollection', 'POST'] as const
}

export function getPostCountCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CountCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CountCollection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CountCollection.post>[0]
      options?: Parameters<typeof client.CountCollection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCountCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CountCollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCountCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.CountCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CountCollection.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CountCollection.post>[0]
            options?: Parameters<typeof client.CountCollection.post>[1]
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
    const mutationDefaults = getPostCountCollectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCropImageMutationKey() {
  return ['CropImage', '/CropImage', 'POST'] as const
}

export function getPostCropImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.CropImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.CropImage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.CropImage.post>[0]
      options?: Parameters<typeof client.CropImage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCropImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.CropImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCropImage<
  TError = Exclude<Awaited<ReturnType<typeof client.CropImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.CropImage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.CropImage.post>[0]
            options?: Parameters<typeof client.CropImage.post>[1]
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
    const mutationDefaults = getPostCropImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDateTimeDifferenceMutationKey() {
  return ['DateTimeDifference', '/DateTimeDifference', 'POST'] as const
}

export function getPostDateTimeDifferenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DateTimeDifference.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DateTimeDifference.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DateTimeDifference.post>[0]
      options?: Parameters<typeof client.DateTimeDifference.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDateTimeDifferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DateTimeDifference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDateTimeDifference<
  TError = Exclude<Awaited<ReturnType<typeof client.DateTimeDifference.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.DateTimeDifference.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.DateTimeDifference.post>[0]
            options?: Parameters<typeof client.DateTimeDifference.post>[1]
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
    const mutationDefaults = getPostDateTimeDifferenceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDateTimeInfoMutationKey() {
  return ['DateTimeInfo', '/DateTimeInfo', 'POST'] as const
}

export function getPostDateTimeInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DateTimeInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DateTimeInfo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DateTimeInfo.post>[0]
      options?: Parameters<typeof client.DateTimeInfo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDateTimeInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DateTimeInfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDateTimeInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.DateTimeInfo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DateTimeInfo.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DateTimeInfo.post>[0]
            options?: Parameters<typeof client.DateTimeInfo.post>[1]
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
    const mutationDefaults = getPostDateTimeInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDecodeStringMutationKey() {
  return ['DecodeString', '/DecodeString', 'POST'] as const
}

export function getPostDecodeStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.DecodeString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.DecodeString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.DecodeString.post>[0]
      options?: Parameters<typeof client.DecodeString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDecodeStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.DecodeString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDecodeString<
  TError = Exclude<Awaited<ReturnType<typeof client.DecodeString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.DecodeString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.DecodeString.post>[0]
            options?: Parameters<typeof client.DecodeString.post>[1]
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
    const mutationDefaults = getPostDecodeStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEncodeStringMutationKey() {
  return ['EncodeString', '/EncodeString', 'POST'] as const
}

export function getPostEncodeStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.EncodeString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.EncodeString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.EncodeString.post>[0]
      options?: Parameters<typeof client.EncodeString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEncodeStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.EncodeString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEncodeString<
  TError = Exclude<Awaited<ReturnType<typeof client.EncodeString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.EncodeString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.EncodeString.post>[0]
            options?: Parameters<typeof client.EncodeString.post>[1]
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
    const mutationDefaults = getPostEncodeStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileToStringMutationKey() {
  return ['FileToString', '/FileToString', 'POST'] as const
}

export function getPostFileToStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.FileToString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.FileToString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.FileToString.post>[0]
      options?: Parameters<typeof client.FileToString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileToStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FileToString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileToString<
  TError = Exclude<Awaited<ReturnType<typeof client.FileToString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.FileToString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.FileToString.post>[0]
            options?: Parameters<typeof client.FileToString.post>[1]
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
    const mutationDefaults = getPostFileToStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFilterCollectionMutationKey() {
  return ['FilterCollection', '/FilterCollection', 'POST'] as const
}

export function getPostFilterCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.FilterCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.FilterCollection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.FilterCollection.post>[0]
      options?: Parameters<typeof client.FilterCollection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilterCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FilterCollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilterCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.FilterCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.FilterCollection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.FilterCollection.post>[0]
            options?: Parameters<typeof client.FilterCollection.post>[1]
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
    const mutationDefaults = getPostFilterCollectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFlipImageMutationKey() {
  return ['FlipImage', '/FlipImage', 'POST'] as const
}

export function getPostFlipImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.FlipImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.FlipImage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.FlipImage.post>[0]
      options?: Parameters<typeof client.FlipImage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFlipImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FlipImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFlipImage<
  TError = Exclude<Awaited<ReturnType<typeof client.FlipImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.FlipImage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.FlipImage.post>[0]
            options?: Parameters<typeof client.FlipImage.post>[1]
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
    const mutationDefaults = getPostFlipImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFormatCurrencyMutationKey() {
  return ['FormatCurrency', '/FormatCurrency', 'POST'] as const
}

export function getPostFormatCurrencyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.FormatCurrency.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.FormatCurrency.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.FormatCurrency.post>[0]
      options?: Parameters<typeof client.FormatCurrency.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFormatCurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FormatCurrency.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFormatCurrency<
  TError = Exclude<Awaited<ReturnType<typeof client.FormatCurrency.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.FormatCurrency.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.FormatCurrency.post>[0]
            options?: Parameters<typeof client.FormatCurrency.post>[1]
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
    const mutationDefaults = getPostFormatCurrencyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFormatDateTimeMutationKey() {
  return ['FormatDateTime', '/FormatDateTime', 'POST'] as const
}

export function getPostFormatDateTimeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.FormatDateTime.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.FormatDateTime.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.FormatDateTime.post>[0]
      options?: Parameters<typeof client.FormatDateTime.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFormatDateTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.FormatDateTime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFormatDateTime<
  TError = Exclude<Awaited<ReturnType<typeof client.FormatDateTime.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.FormatDateTime.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.FormatDateTime.post>[0]
            options?: Parameters<typeof client.FormatDateTime.post>[1]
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
    const mutationDefaults = getPostFormatDateTimeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGenerateGuidMutationKey() {
  return ['GenerateGuid', '/GenerateGuid', 'POST'] as const
}

export function getPostGenerateGuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateGuid.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GenerateGuid.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GenerateGuid.post>[0]
      options?: Parameters<typeof client.GenerateGuid.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateGuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GenerateGuid.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGenerateGuid<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateGuid.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GenerateGuid.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GenerateGuid.post>[0]
            options?: Parameters<typeof client.GenerateGuid.post>[1]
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
    const mutationDefaults = getPostGenerateGuidMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGenerateHashMutationKey() {
  return ['GenerateHash', '/GenerateHash', 'POST'] as const
}

export function getPostGenerateHashMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateHash.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GenerateHash.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GenerateHash.post>[0]
      options?: Parameters<typeof client.GenerateHash.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GenerateHash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGenerateHash<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateHash.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GenerateHash.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GenerateHash.post>[0]
            options?: Parameters<typeof client.GenerateHash.post>[1]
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
    const mutationDefaults = getPostGenerateHashMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGenerateQRCodeMutationKey() {
  return ['GenerateQRCode', '/GenerateQRCode', 'POST'] as const
}

export function getPostGenerateQRCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateQRCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GenerateQRCode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GenerateQRCode.post>[0]
      options?: Parameters<typeof client.GenerateQRCode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateQRCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GenerateQRCode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGenerateQRCode<
  TError = Exclude<Awaited<ReturnType<typeof client.GenerateQRCode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GenerateQRCode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GenerateQRCode.post>[0]
            options?: Parameters<typeof client.GenerateQRCode.post>[1]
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
    const mutationDefaults = getPostGenerateQRCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostJSONtoCSVMutationKey() {
  return ['JSONtoCSV', '/JSONtoCSV', 'POST'] as const
}

export function getPostJSONtoCSVMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoCSV.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.JSONtoCSV.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.JSONtoCSV.post>[0]
      options?: Parameters<typeof client.JSONtoCSV.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJSONtoCSVMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.JSONtoCSV.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJSONtoCSV<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoCSV.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.JSONtoCSV.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.JSONtoCSV.post>[0]
            options?: Parameters<typeof client.JSONtoCSV.post>[1]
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
    const mutationDefaults = getPostJSONtoCSVMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostJSONtoHTMLMutationKey() {
  return ['JSONtoHTML', '/JSONtoHTML', 'POST'] as const
}

export function getPostJSONtoHTMLMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoHTML.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.JSONtoHTML.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.JSONtoHTML.post>[0]
      options?: Parameters<typeof client.JSONtoHTML.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJSONtoHTMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.JSONtoHTML.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJSONtoHTML<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoHTML.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.JSONtoHTML.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.JSONtoHTML.post>[0]
            options?: Parameters<typeof client.JSONtoHTML.post>[1]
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
    const mutationDefaults = getPostJSONtoHTMLMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostJSONtoXMLMutationKey() {
  return ['JSONtoXML', '/JSONtoXML', 'POST'] as const
}

export function getPostJSONtoXMLMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoXML.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.JSONtoXML.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.JSONtoXML.post>[0]
      options?: Parameters<typeof client.JSONtoXML.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJSONtoXMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.JSONtoXML.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJSONtoXML<
  TError = Exclude<Awaited<ReturnType<typeof client.JSONtoXML.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.JSONtoXML.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.JSONtoXML.post>[0]
            options?: Parameters<typeof client.JSONtoXML.post>[1]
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
    const mutationDefaults = getPostJSONtoXMLMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostJoinStringsMutationKey() {
  return ['JoinStrings', '/JoinStrings', 'POST'] as const
}

export function getPostJoinStringsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.JoinStrings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.JoinStrings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.JoinStrings.post>[0]
      options?: Parameters<typeof client.JoinStrings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJoinStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.JoinStrings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJoinStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.JoinStrings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.JoinStrings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.JoinStrings.post>[0]
            options?: Parameters<typeof client.JoinStrings.post>[1]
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
    const mutationDefaults = getPostJoinStringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMarketIndexMutationKey() {
  return ['MarketIndex', '/MarketIndex', 'POST'] as const
}

export function getPostMarketIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.MarketIndex.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.MarketIndex.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.MarketIndex.post>[0]
      options?: Parameters<typeof client.MarketIndex.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.MarketIndex.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.MarketIndex.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.MarketIndex.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.MarketIndex.post>[0]
            options?: Parameters<typeof client.MarketIndex.post>[1]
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
    const mutationDefaults = getPostMarketIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQueryJSONMutationKey() {
  return ['QueryJSON', '/QueryJSON', 'POST'] as const
}

export function getPostQueryJSONMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.QueryJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.QueryJSON.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.QueryJSON.post>[0]
      options?: Parameters<typeof client.QueryJSON.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryJSONMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.QueryJSON.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQueryJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.QueryJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.QueryJSON.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.QueryJSON.post>[0]
            options?: Parameters<typeof client.QueryJSON.post>[1]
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
    const mutationDefaults = getPostQueryJSONMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostQueryXMLMutationKey() {
  return ['QueryXML', '/QueryXML', 'POST'] as const
}

export function getPostQueryXMLMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.QueryXML.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.QueryXML.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.QueryXML.post>[0]
      options?: Parameters<typeof client.QueryXML.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryXMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.QueryXML.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQueryXML<
  TError = Exclude<Awaited<ReturnType<typeof client.QueryXML.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.QueryXML.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.QueryXML.post>[0]
            options?: Parameters<typeof client.QueryXML.post>[1]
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
    const mutationDefaults = getPostQueryXMLMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRandomNumberMutationKey() {
  return ['RandomNumber', '/RandomNumber', 'POST'] as const
}

export function getPostRandomNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RandomNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RandomNumber.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RandomNumber.post>[0]
      options?: Parameters<typeof client.RandomNumber.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRandomNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RandomNumber.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRandomNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.RandomNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.RandomNumber.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.RandomNumber.post>[0]
            options?: Parameters<typeof client.RandomNumber.post>[1]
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
    const mutationDefaults = getPostRandomNumberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRedactStringMutationKey() {
  return ['RedactString', '/RedactString', 'POST'] as const
}

export function getPostRedactStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RedactString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RedactString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RedactString.post>[0]
      options?: Parameters<typeof client.RedactString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRedactStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RedactString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRedactString<
  TError = Exclude<Awaited<ReturnType<typeof client.RedactString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.RedactString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.RedactString.post>[0]
            options?: Parameters<typeof client.RedactString.post>[1]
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
    const mutationDefaults = getPostRedactStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRemoveFromCollectionMutationKey() {
  return ['RemoveFromCollection', '/RemoveFromCollection', 'POST'] as const
}

export function getPostRemoveFromCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveFromCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RemoveFromCollection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RemoveFromCollection.post>[0]
      options?: Parameters<typeof client.RemoveFromCollection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemoveFromCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RemoveFromCollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRemoveFromCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.RemoveFromCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.RemoveFromCollection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.RemoveFromCollection.post>[0]
            options?: Parameters<typeof client.RemoveFromCollection.post>[1]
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
    const mutationDefaults = getPostRemoveFromCollectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostReplaceStringMutationKey() {
  return ['ReplaceString', '/ReplaceString', 'POST'] as const
}

export function getPostReplaceStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ReplaceString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ReplaceString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ReplaceString.post>[0]
      options?: Parameters<typeof client.ReplaceString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReplaceStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ReplaceString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReplaceString<
  TError = Exclude<Awaited<ReturnType<typeof client.ReplaceString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ReplaceString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ReplaceString.post>[0]
            options?: Parameters<typeof client.ReplaceString.post>[1]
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
    const mutationDefaults = getPostReplaceStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostReplaceValuesInCollectionMutationKey() {
  return ['ReplaceValuesInCollection', '/ReplaceValuesInCollection', 'POST'] as const
}

export function getPostReplaceValuesInCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ReplaceValuesInCollection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ReplaceValuesInCollection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ReplaceValuesInCollection.post>[0]
      options?: Parameters<typeof client.ReplaceValuesInCollection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReplaceValuesInCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ReplaceValuesInCollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReplaceValuesInCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ReplaceValuesInCollection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ReplaceValuesInCollection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ReplaceValuesInCollection.post>[0]
            options?: Parameters<typeof client.ReplaceValuesInCollection.post>[1]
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
    const mutationDefaults = getPostReplaceValuesInCollectionMutationOptions<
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

export function getPostResizeImageMutationKey() {
  return ['ResizeImage', '/ResizeImage', 'POST'] as const
}

export function getPostResizeImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ResizeImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ResizeImage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ResizeImage.post>[0]
      options?: Parameters<typeof client.ResizeImage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResizeImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ResizeImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostResizeImage<
  TError = Exclude<Awaited<ReturnType<typeof client.ResizeImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ResizeImage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ResizeImage.post>[0]
            options?: Parameters<typeof client.ResizeImage.post>[1]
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
    const mutationDefaults = getPostResizeImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRotateImageMutationKey() {
  return ['RotateImage', '/RotateImage', 'POST'] as const
}

export function getPostRotateImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RotateImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RotateImage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RotateImage.post>[0]
      options?: Parameters<typeof client.RotateImage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRotateImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RotateImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRotateImage<
  TError = Exclude<Awaited<ReturnType<typeof client.RotateImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.RotateImage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.RotateImage.post>[0]
            options?: Parameters<typeof client.RotateImage.post>[1]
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
    const mutationDefaults = getPostRotateImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRoundNumberMutationKey() {
  return ['RoundNumber', '/RoundNumber', 'POST'] as const
}

export function getPostRoundNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.RoundNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.RoundNumber.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.RoundNumber.post>[0]
      options?: Parameters<typeof client.RoundNumber.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoundNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.RoundNumber.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRoundNumber<
  TError = Exclude<Awaited<ReturnType<typeof client.RoundNumber.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.RoundNumber.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.RoundNumber.post>[0]
            options?: Parameters<typeof client.RoundNumber.post>[1]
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
    const mutationDefaults = getPostRoundNumberMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostShortenLinkMutationKey() {
  return ['ShortenLink', '/ShortenLink', 'POST'] as const
}

export function getPostShortenLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ShortenLink.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ShortenLink.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ShortenLink.post>[0]
      options?: Parameters<typeof client.ShortenLink.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShortenLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ShortenLink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostShortenLink<
  TError = Exclude<Awaited<ReturnType<typeof client.ShortenLink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ShortenLink.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ShortenLink.post>[0]
            options?: Parameters<typeof client.ShortenLink.post>[1]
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
    const mutationDefaults = getPostShortenLinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSortCollectionMutationKey() {
  return ['SortCollection', '/SortCollection', 'POST'] as const
}

export function getPostSortCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SortCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SortCollection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SortCollection.post>[0]
      options?: Parameters<typeof client.SortCollection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSortCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SortCollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSortCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.SortCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SortCollection.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SortCollection.post>[0]
            options?: Parameters<typeof client.SortCollection.post>[1]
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
    const mutationDefaults = getPostSortCollectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSpeechToTextMutationKey() {
  return ['SpeechToText', '/SpeechToText', 'POST'] as const
}

export function getPostSpeechToTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SpeechToText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SpeechToText.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SpeechToText.post>[0]
      options?: Parameters<typeof client.SpeechToText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpeechToTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SpeechToText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpeechToText<
  TError = Exclude<Awaited<ReturnType<typeof client.SpeechToText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SpeechToText.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SpeechToText.post>[0]
            options?: Parameters<typeof client.SpeechToText.post>[1]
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
    const mutationDefaults = getPostSpeechToTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSplitCollectionMutationKey() {
  return ['SplitCollection', '/SplitCollection', 'POST'] as const
}

export function getPostSplitCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SplitCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SplitCollection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SplitCollection.post>[0]
      options?: Parameters<typeof client.SplitCollection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSplitCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SplitCollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSplitCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.SplitCollection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SplitCollection.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SplitCollection.post>[0]
            options?: Parameters<typeof client.SplitCollection.post>[1]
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
    const mutationDefaults = getPostSplitCollectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSplitStringMutationKey() {
  return ['SplitString', '/SplitString', 'POST'] as const
}

export function getPostSplitStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SplitString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SplitString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SplitString.post>[0]
      options?: Parameters<typeof client.SplitString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSplitStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SplitString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSplitString<
  TError = Exclude<Awaited<ReturnType<typeof client.SplitString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SplitString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SplitString.post>[0]
            options?: Parameters<typeof client.SplitString.post>[1]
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
    const mutationDefaults = getPostSplitStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStandardDeviationMutationKey() {
  return ['StandardDeviation', '/StandardDeviation', 'POST'] as const
}

export function getPostStandardDeviationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StandardDeviation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StandardDeviation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StandardDeviation.post>[0]
      options?: Parameters<typeof client.StandardDeviation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStandardDeviationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StandardDeviation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStandardDeviation<
  TError = Exclude<Awaited<ReturnType<typeof client.StandardDeviation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.StandardDeviation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.StandardDeviation.post>[0]
            options?: Parameters<typeof client.StandardDeviation.post>[1]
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
    const mutationDefaults = getPostStandardDeviationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStockPricesMutationKey() {
  return ['StockPrices', '/StockPrices', 'POST'] as const
}

export function getPostStockPricesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StockPrices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StockPrices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StockPrices.post>[0]
      options?: Parameters<typeof client.StockPrices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStockPricesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StockPrices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStockPrices<
  TError = Exclude<Awaited<ReturnType<typeof client.StockPrices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.StockPrices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.StockPrices.post>[0]
            options?: Parameters<typeof client.StockPrices.post>[1]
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
    const mutationDefaults = getPostStockPricesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostStringToFileMutationKey() {
  return ['StringToFile', '/StringToFile', 'POST'] as const
}

export function getPostStringToFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.StringToFile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.StringToFile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.StringToFile.post>[0]
      options?: Parameters<typeof client.StringToFile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStringToFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.StringToFile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStringToFile<
  TError = Exclude<Awaited<ReturnType<typeof client.StringToFile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.StringToFile.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.StringToFile.post>[0]
            options?: Parameters<typeof client.StringToFile.post>[1]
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
    const mutationDefaults = getPostStringToFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTextToSpeechMutationKey() {
  return ['TextToSpeech', '/TextToSpeech', 'POST'] as const
}

export function getPostTextToSpeechMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TextToSpeech.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TextToSpeech.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TextToSpeech.post>[0]
      options?: Parameters<typeof client.TextToSpeech.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTextToSpeechMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TextToSpeech.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTextToSpeech<
  TError = Exclude<Awaited<ReturnType<typeof client.TextToSpeech.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TextToSpeech.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TextToSpeech.post>[0]
            options?: Parameters<typeof client.TextToSpeech.post>[1]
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
    const mutationDefaults = getPostTextToSpeechMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTranslateStringMutationKey() {
  return ['TranslateString', '/TranslateString', 'POST'] as const
}

export function getPostTranslateStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TranslateString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TranslateString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TranslateString.post>[0]
      options?: Parameters<typeof client.TranslateString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTranslateStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TranslateString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTranslateString<
  TError = Exclude<Awaited<ReturnType<typeof client.TranslateString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TranslateString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TranslateString.post>[0]
            options?: Parameters<typeof client.TranslateString.post>[1]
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
    const mutationDefaults = getPostTranslateStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTrimStringMutationKey() {
  return ['TrimString', '/TrimString', 'POST'] as const
}

export function getPostTrimStringMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.TrimString.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.TrimString.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.TrimString.post>[0]
      options?: Parameters<typeof client.TrimString.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrimStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.TrimString.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTrimString<
  TError = Exclude<Awaited<ReturnType<typeof client.TrimString.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.TrimString.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.TrimString.post>[0]
            options?: Parameters<typeof client.TrimString.post>[1]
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
    const mutationDefaults = getPostTrimStringMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostURLDecodeMutationKey() {
  return ['URLDecode', '/URLDecode', 'POST'] as const
}

export function getPostURLDecodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.URLDecode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.URLDecode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.URLDecode.post>[0]
      options?: Parameters<typeof client.URLDecode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostURLDecodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.URLDecode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostURLDecode<
  TError = Exclude<Awaited<ReturnType<typeof client.URLDecode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.URLDecode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.URLDecode.post>[0]
            options?: Parameters<typeof client.URLDecode.post>[1]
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
    const mutationDefaults = getPostURLDecodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostURLEncodeMutationKey() {
  return ['URLEncode', '/URLEncode', 'POST'] as const
}

export function getPostURLEncodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.URLEncode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.URLEncode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.URLEncode.post>[0]
      options?: Parameters<typeof client.URLEncode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostURLEncodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.URLEncode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostURLEncode<
  TError = Exclude<Awaited<ReturnType<typeof client.URLEncode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.URLEncode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.URLEncode.post>[0]
            options?: Parameters<typeof client.URLEncode.post>[1]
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
    const mutationDefaults = getPostURLEncodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostValidateEmailMutationKey() {
  return ['ValidateEmail', '/ValidateEmail', 'POST'] as const
}

export function getPostValidateEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ValidateEmail.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ValidateEmail.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ValidateEmail.post>[0]
      options?: Parameters<typeof client.ValidateEmail.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidateEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ValidateEmail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostValidateEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.ValidateEmail.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ValidateEmail.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ValidateEmail.post>[0]
            options?: Parameters<typeof client.ValidateEmail.post>[1]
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
    const mutationDefaults = getPostValidateEmailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVerifyHashMutationKey() {
  return ['VerifyHash', '/VerifyHash', 'POST'] as const
}

export function getPostVerifyHashMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.VerifyHash.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.VerifyHash.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.VerifyHash.post>[0]
      options?: Parameters<typeof client.VerifyHash.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.VerifyHash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVerifyHash<
  TError = Exclude<Awaited<ReturnType<typeof client.VerifyHash.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.VerifyHash.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.VerifyHash.post>[0]
            options?: Parameters<typeof client.VerifyHash.post>[1]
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
    const mutationDefaults = getPostVerifyHashMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWatermarkImageMutationKey() {
  return ['WatermarkImage', '/WatermarkImage', 'POST'] as const
}

export function getPostWatermarkImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.WatermarkImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.WatermarkImage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.WatermarkImage.post>[0]
      options?: Parameters<typeof client.WatermarkImage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWatermarkImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.WatermarkImage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWatermarkImage<
  TError = Exclude<Awaited<ReturnType<typeof client.WatermarkImage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.WatermarkImage.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.WatermarkImage.post>[0]
            options?: Parameters<typeof client.WatermarkImage.post>[1]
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
    const mutationDefaults = getPostWatermarkImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWorldTimeMutationKey() {
  return ['WorldTime', '/WorldTime', 'POST'] as const
}

export function getPostWorldTimeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.WorldTime.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.WorldTime.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.WorldTime.post>[0]
      options?: Parameters<typeof client.WorldTime.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorldTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.WorldTime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWorldTime<
  TError = Exclude<Awaited<ReturnType<typeof client.WorldTime.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.WorldTime.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.WorldTime.post>[0]
            options?: Parameters<typeof client.WorldTime.post>[1]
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
    const mutationDefaults = getPostWorldTimeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXMLtoJSONMutationKey() {
  return ['XMLtoJSON', '/XMLtoJSON', 'POST'] as const
}

export function getPostXMLtoJSONMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.XMLtoJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.XMLtoJSON.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.XMLtoJSON.post>[0]
      options?: Parameters<typeof client.XMLtoJSON.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXMLtoJSONMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.XMLtoJSON.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXMLtoJSON<
  TError = Exclude<Awaited<ReturnType<typeof client.XMLtoJSON.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.XMLtoJSON.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.XMLtoJSON.post>[0]
            options?: Parameters<typeof client.XMLtoJSON.post>[1]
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
    const mutationDefaults = getPostXMLtoJSONMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
